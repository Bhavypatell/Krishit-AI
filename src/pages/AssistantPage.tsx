import { useEffect, useRef, useState } from 'react';
import {
  AlertTriangle,
  History,
  Loader2,
  MessageSquarePlus,
  RefreshCw,
  RotateCcw,
  Send,
  ShieldAlert,
  Sparkles,
  Sprout,
  Trash2,
} from 'lucide-react';
import type {
  AssistantMessage,
  AssistantSession,
  CropScan,
  LanguageCode,
} from '../../shared/types.ts';
import type { TranslationDictionary } from '../translations/index.ts';
import { getCropLocalizedName } from '../translations/index.ts';
import { krishitApi } from '../services/api.ts';

const SESSIONS_STORAGE_KEY = 'krishit_chat_sessions_v1';
const MAX_STORED_SESSIONS = 15;

interface AssistantPageProps {
  scans: CropScan[];
  language: LanguageCode;
  t: TranslationDictionary;
  initialScanContextId?: string | null;
}

function createWelcomeMessage(content: string): AssistantMessage {
  return {
    id: 'welcome',
    role: 'assistant',
    content,
    timestamp: new Date().toISOString(),
  };
}

function loadStoredSessions(): AssistantSession[] {
  if (typeof window === 'undefined') return [];
  try {
    const raw = window.localStorage.getItem(SESSIONS_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed.filter(
      (s): s is AssistantSession =>
        typeof s === 'object' &&
        s !== null &&
        typeof s.id === 'string' &&
        typeof s.title === 'string' &&
        Array.isArray(s.messages)
    );
  } catch {
    return [];
  }
}

function saveStoredSessions(sessions: AssistantSession[]): void {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(
      SESSIONS_STORAGE_KEY,
      JSON.stringify(sessions.slice(0, MAX_STORED_SESSIONS))
    );
  } catch {
    // Ignore storage quota issues cleanly
  }
}

export function AssistantPage({
  scans,
  language,
  t,
  initialScanContextId,
}: AssistantPageProps) {
  const [sessions, setSessions] = useState<AssistantSession[]>(() => loadStoredSessions());
  const [activeSessionId, setActiveSessionId] = useState<string>(() => `sess-${Date.now()}`);
  const [selectedScanId, setSelectedScanId] = useState<string>(initialScanContextId ?? '');
  const [messages, setMessages] = useState<AssistantMessage[]>(() => [
    createWelcomeMessage(t.assistant.welcomeMessage),
  ]);
  const [input, setInput] = useState('');
  const [sending, setSending] = useState(false);
  const [errorState, setErrorState] = useState<{
    message: string;
    code?: string;
    retryPrompt: string;
    retryHistory: Array<{ role: 'user' | 'assistant'; content: string }>;
  } | null>(null);

  const scrollRef = useRef<HTMLDivElement | null>(null);
  const inFlightRef = useRef<boolean>(false);

  useEffect(() => {
    if (initialScanContextId) {
      setSelectedScanId(initialScanContextId);
    }
  }, [initialScanContextId]);

  // Keep welcome message updated when language switches and no user messages yet
  useEffect(() => {
    setMessages((prev) => {
      if (prev.length === 1 && prev[0].id === 'welcome') {
        return [{ ...prev[0], content: t.assistant.welcomeMessage }];
      }
      return prev;
    });
  }, [t.assistant.welcomeMessage]);

  useEffect(() => {
    scrollRef.current?.scrollTo({
      top: scrollRef.current.scrollHeight,
      behavior: 'smooth',
    });
  }, [messages, sending, errorState]);

  const persistSession = (
    sessionId: string,
    updatedMessages: AssistantMessage[],
    scanId: string
  ) => {
    const userMessages = updatedMessages.filter((m) => m.role === 'user');
    if (userMessages.length === 0) return;

    const firstPrompt = userMessages[0].content;
    const title = firstPrompt.length > 52 ? `${firstPrompt.slice(0, 52)}...` : firstPrompt;
    const updatedSession: AssistantSession = {
      id: sessionId,
      title,
      language,
      scanId,
      messages: updatedMessages,
      updatedAt: new Date().toISOString(),
    };

    setSessions((prev) => {
      const next = [updatedSession, ...prev.filter((s) => s.id !== sessionId)].slice(
        0,
        MAX_STORED_SESSIONS
      );
      saveStoredSessions(next);
      return next;
    });
  };

  const executeAssistantRequest = async (
    promptText: string,
    historyForApi: Array<{ role: 'user' | 'assistant'; content: string }>,
    messagesWithUserTurn: AssistantMessage[]
  ) => {
    if (inFlightRef.current) return;
    inFlightRef.current = true;
    setErrorState(null);
    setSending(true);

    try {
      const response = await krishitApi.sendAssistantMessage({
        message: promptText,
        language,
        history: historyForApi,
        scanId: selectedScanId || undefined,
      });

      const assistantTurn: AssistantMessage = {
        id: `asst-${Date.now()}`,
        role: 'assistant',
        content: response.reply,
        timestamp: response.timestamp,
        followUpQuestions: response.follow_up_questions,
        uncertaintyNote: response.uncertainty_note,
        expertReferralNeeded: response.expert_referral_needed,
      };

      const nextMessages = [...messagesWithUserTurn, assistantTurn];
      setMessages(nextMessages);
      persistSession(activeSessionId, nextMessages, selectedScanId);
    } catch (err) {
      const apiErr = err as Error & { code?: string };
      setErrorState({
        message:
          apiErr instanceof Error
            ? apiErr.message
            : 'Could not reach Krishit AI Assistant. Please click Retry.',
        code: apiErr?.code,
        retryPrompt: promptText,
        retryHistory: historyForApi,
      });
    } finally {
      inFlightRef.current = false;
      setSending(false);
    }
  };

  const sendMessage = async (promptText: string) => {
    const trimmed = promptText.trim();
    if (!trimmed || sending || inFlightRef.current) return;

    // Exclude any trailing unanswered user turn from a prior failed request before building history
    const cleanBaseMessages =
      errorState && messages[messages.length - 1]?.role === 'user'
        ? messages.slice(0, -1)
        : messages;

    const historyForApi = cleanBaseMessages
      .filter((m) => m.id !== 'welcome')
      .map((m) => ({ role: m.role, content: m.content }));

    const userTurn: AssistantMessage = {
      id: `user-${Date.now()}`,
      role: 'user',
      content: trimmed,
      timestamp: new Date().toISOString(),
    };

    const nextWithUser = [...cleanBaseMessages, userTurn];
    setMessages(nextWithUser);
    setInput('');

    await executeAssistantRequest(trimmed, historyForApi, nextWithUser);
  };

  const handleRetry = async () => {
    if (!errorState || sending || inFlightRef.current) return;
    await executeAssistantRequest(errorState.retryPrompt, errorState.retryHistory, messages);
  };

  const handleNewChat = () => {
    setErrorState(null);
    setActiveSessionId(`sess-${Date.now()}`);
    setMessages([createWelcomeMessage(t.assistant.welcomeMessage)]);
  };

  const handleClearCurrentChat = () => {
    setErrorState(null);
    setMessages([createWelcomeMessage(t.assistant.welcomeMessage)]);
    setSessions((prev) => {
      const next = prev.filter((s) => s.id !== activeSessionId);
      saveStoredSessions(next);
      return next;
    });
  };

  const handleOpenSession = (session: AssistantSession) => {
    setErrorState(null);
    setActiveSessionId(session.id);
    setSelectedScanId(session.scanId || '');
    setMessages(
      session.messages.length > 0
        ? session.messages
        : [createWelcomeMessage(t.assistant.welcomeMessage)]
    );
  };

  const handleDeleteSession = (sessionId: string) => {
    setSessions((prev) => {
      const next = prev.filter((s) => s.id !== sessionId);
      saveStoredSessions(next);
      return next;
    });
    if (sessionId === activeSessionId) {
      handleNewChat();
    }
  };

  return (
    <div className="space-y-5">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-semibold text-[#14281E] dark:text-[#F3F7F4]">
            {t.assistant.pageTitle}
          </h1>
          <p className="mt-1.5 text-sm text-[#54635B] dark:text-[#A4B3AA]">
            {t.assistant.pageSubtitle}
          </p>
        </div>

        <div className="flex items-center gap-2 self-start sm:self-auto">
          <button
            type="button"
            onClick={handleNewChat}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-md bg-[#1B4332] hover:bg-[#143326] dark:bg-[#2D6A4F] dark:hover:bg-[#388060] text-[#FAF8F4] text-xs font-medium whitespace-nowrap cursor-pointer"
          >
            <MessageSquarePlus className="w-3.5 h-3.5" aria-hidden="true" />
            <span>{t.assistant.newChat}</span>
          </button>
          <button
            type="button"
            onClick={handleClearCurrentChat}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-md border border-[#D4CCB9] dark:border-[#2F4138] bg-[#FFFFFF] dark:bg-[#141E19] text-xs font-medium text-[#2C3B33] dark:text-[#CEDAD2] hover:bg-[#F4F0E8] dark:hover:bg-[#1C2A24] whitespace-nowrap cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
            <span>{t.assistant.clearChat}</span>
          </button>
        </div>
      </div>

      {/* Main Assistant Split */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Chat Thread */}
        <section className="lg:col-span-8 rounded-lg border border-[#E2DCD0] dark:border-[#24322B] bg-[#FFFFFF] dark:bg-[#141E19] flex flex-col h-[620px]">
          {/* Scan Context Bar */}
          <div className="px-4 py-3 border-b border-[#ECE7DC] dark:border-[#223029] bg-[#FAF8F4] dark:bg-[#111915] flex flex-col sm:flex-row sm:items-center justify-between gap-2">
            <label
              htmlFor="assistant-scan-context"
              className="text-xs font-medium text-[#54635B] dark:text-[#A4B3AA]"
            >
              {t.assistant.contextScanLabel}
            </label>
            <select
              id="assistant-scan-context"
              value={selectedScanId}
              onChange={(e) => setSelectedScanId(e.target.value)}
              className="text-xs px-2.5 py-1.5 rounded border border-[#DCD5C8] dark:border-[#283830] bg-[#FFFFFF] dark:bg-[#151F1B] text-[#18221D] dark:text-[#EEF2EF] w-full sm:max-w-xs cursor-pointer"
            >
              <option value="">{t.assistant.noScanContext}</option>
              {scans.map((s) => (
                <option key={s.id} value={s.id}>
                  {s.id} · {getCropLocalizedName(s.crop_id, language)} — {s.possible_condition.slice(0, 38)}
                </option>
              ))}
            </select>
          </div>

          {/* Messages */}
          <div ref={scrollRef} className="flex-1 overflow-y-auto p-4 sm:p-5 space-y-4">
            {messages.map((msg, index) => {
              const isUser = msg.role === 'user';
              const isLatestMessage = index === messages.length - 1;
              return (
                <div
                  key={msg.id}
                  className={`flex flex-col ${isUser ? 'items-end' : 'items-start'}`}
                >
                  <div
                    className={`max-w-[90%] sm:max-w-[85%] rounded-lg px-4 py-3 text-sm leading-relaxed whitespace-pre-wrap ${
                      isUser
                        ? 'bg-[#1B4332] text-[#FAF8F4] dark:bg-[#2D6A4F]'
                        : 'bg-[#F4F0E8] dark:bg-[#192620] text-[#18221D] dark:text-[#E6EEE9] border border-[#E6E0D5] dark:border-[#25362E]'
                    }`}
                  >
                    {!isUser && (
                      <div className="flex items-center gap-1.5 text-[11px] font-medium text-[#2D6A4F] dark:text-[#74C69D] mb-1.5">
                        <Sprout className="w-3 h-3" aria-hidden="true" />
                        <span>Krishit AI Assistant</span>
                      </div>
                    )}
                    <div>{msg.content}</div>

                    {/* Structured Uncertainty & Expert Verification Notice */}
                    {!isUser && (msg.uncertaintyNote || msg.expertReferralNeeded) && (
                      <div className="mt-3 pt-2.5 border-t border-[#DFD8CA] dark:border-[#2A3D34] text-xs text-[#6B4A1B] dark:text-[#E5C58A] flex items-start gap-2">
                        <ShieldAlert className="w-3.5 h-3.5 shrink-0 mt-0.5" aria-hidden="true" />
                        <div>
                          <p className="font-semibold">{t.assistant.uncertaintyTitle}</p>
                          <p className="mt-0.5 leading-relaxed">
                            {msg.uncertaintyNote ||
                              'Multiple field conditions can look similar. Verify this issue with a local Krishi Vigyan Kendra (KVK) or licensed agronomist before applying inputs.'}
                          </p>
                        </div>
                      </div>
                    )}
                  </div>

                  {/* Follow-up Question Suggestions */}
                  {!isUser &&
                    isLatestMessage &&
                    !sending &&
                    msg.followUpQuestions &&
                    msg.followUpQuestions.length > 0 && (
                      <div className="mt-2.5 max-w-[90%] sm:max-w-[85%] space-y-1.5">
                        <p className="text-[11px] font-medium text-[#54635B] dark:text-[#96A69C] inline-flex items-center gap-1">
                          <Sparkles className="w-3 h-3 text-[#2D6A4F] dark:text-[#74C69D]" aria-hidden="true" />
                          <span>{t.assistant.followUpLabel}</span>
                        </p>
                        <div className="flex flex-wrap gap-2">
                          {msg.followUpQuestions.map((followUp, qIdx) => (
                            <button
                              key={qIdx}
                              type="button"
                              onClick={() => void sendMessage(followUp)}
                              className="text-left px-3 py-1.5 rounded-md border border-[#DCD5C8] dark:border-[#2B3D34] bg-[#FFFFFF] dark:bg-[#141E19] hover:bg-[#EFEAE0] dark:hover:bg-[#1E2E26] text-xs text-[#1B4332] dark:text-[#A9DEC0] transition-colors cursor-pointer"
                            >
                              {followUp}
                            </button>
                          ))}
                        </div>
                      </div>
                    )}
                </div>
              );
            })}

            {sending && (
              <div className="flex justify-start" role="status" aria-live="polite">
                <div className="rounded-lg px-4 py-3 text-xs text-[#54635B] dark:text-[#A4B3AA] bg-[#F4F0E8] dark:bg-[#192620] border border-[#E6E0D5] dark:border-[#25362E] inline-flex items-center gap-2.5">
                  <Loader2 className="w-3.5 h-3.5 animate-spin text-[#2D6A4F] dark:text-[#74C69D]" aria-hidden="true" />
                  <span>{t.assistant.thinkingText}</span>
                </div>
              </div>
            )}

            {errorState && (
              <div
                role="alert"
                className="p-3.5 rounded-md border border-[#D8B4A6] dark:border-[#5C342B] bg-[#FBF2EE] dark:bg-[#241614] text-xs text-[#7D2E1D] dark:text-[#F0ADA0] space-y-2.5"
              >
                <div className="flex items-start gap-2">
                  <AlertTriangle className="w-4 h-4 shrink-0 mt-0.5" aria-hidden="true" />
                  <p className="leading-relaxed">{errorState.message}</p>
                </div>
                <div className="flex items-center gap-2 pl-6">
                  <button
                    type="button"
                    onClick={() => void handleRetry()}
                    disabled={sending}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded border border-[#C68E7A] dark:border-[#7B4539] bg-[#FFFFFF] dark:bg-[#1B1210] text-[#7D2E1D] dark:text-[#F6C4B8] font-medium hover:bg-[#F5E6DF] dark:hover:bg-[#2E1C19] disabled:opacity-50 cursor-pointer"
                  >
                    <RefreshCw className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>{t.assistant.retryButton}</span>
                  </button>
                </div>
              </div>
            )}
          </div>

          {/* Composer */}
          <form
            onSubmit={(e) => {
              e.preventDefault();
              void sendMessage(input);
            }}
            className="p-3.5 border-t border-[#ECE7DC] dark:border-[#223029] flex items-center gap-2.5"
          >
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder={t.assistant.inputPlaceholder}
              aria-label={t.assistant.inputPlaceholder}
              disabled={sending}
              className="flex-1 min-w-0 px-3.5 py-2.5 text-sm rounded-md border border-[#DCD5C8] dark:border-[#283830] bg-[#FAF8F4] dark:bg-[#111915] text-[#18221D] dark:text-[#EEF2EF] focus:outline-none focus:ring-2 focus:ring-[#2D6A4F]"
            />
            <button
              type="submit"
              disabled={sending || !input.trim()}
              className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-md bg-[#1B4332] hover:bg-[#143326] dark:bg-[#2D6A4F] dark:hover:bg-[#388060] text-[#FAF8F4] text-sm font-medium disabled:opacity-50 whitespace-nowrap cursor-pointer"
            >
              <Send className="w-4 h-4" aria-hidden="true" />
              <span>{t.assistant.sendButton}</span>
            </button>
          </form>
        </section>

        {/* Right Sidebar: Suggested Starter Questions, History & Safety Notice */}
        <aside className="lg:col-span-4 space-y-4">
          <div className="p-5 rounded-lg border border-[#E2DCD0] dark:border-[#24322B] bg-[#FFFFFF] dark:bg-[#141E19] space-y-3">
            <h2 className="text-sm font-semibold text-[#14281E] dark:text-[#F3F7F4]">
              {t.assistant.suggestedLabel}
            </h2>
            <div className="space-y-2">
              {t.assistant.exampleQuestions.map((question, idx) => (
                <button
                  key={idx}
                  type="button"
                  disabled={sending}
                  onClick={() => void sendMessage(question)}
                  className="w-full text-left px-3.5 py-2.5 rounded-md border border-[#E2DCD0] dark:border-[#26362E] bg-[#FAF8F4] dark:bg-[#111915] hover:bg-[#EFEAE0] dark:hover:bg-[#1B2A23] text-xs text-[#2B3B33] dark:text-[#CEDAD2] transition-colors disabled:opacity-50 cursor-pointer"
                >
                  {question}
                </button>
              ))}
            </div>
          </div>

          {/* Conversation History */}
          <div className="p-5 rounded-lg border border-[#E2DCD0] dark:border-[#24322B] bg-[#FFFFFF] dark:bg-[#141E19] space-y-3">
            <div className="flex items-center justify-between gap-2">
              <h2 className="text-sm font-semibold text-[#14281E] dark:text-[#F3F7F4] inline-flex items-center gap-1.5">
                <History className="w-4 h-4 text-[#2D6A4F] dark:text-[#74C69D]" aria-hidden="true" />
                <span>{t.assistant.historyTitle}</span>
              </h2>
              <span className="text-[11px] font-mono-tabular text-[#647169] dark:text-[#96A69C]">
                {sessions.length}
              </span>
            </div>
            {sessions.length === 0 ? (
              <p className="text-xs text-[#647169] dark:text-[#96A69C]">{t.assistant.noHistory}</p>
            ) : (
              <ul className="divide-y divide-[#ECE7DC] dark:divide-[#223029] max-h-52 overflow-y-auto">
                {sessions.map((sess) => {
                  const isCurrent = sess.id === activeSessionId;
                  return (
                    <li key={sess.id} className="py-2 first:pt-0 last:pb-0 flex items-center justify-between gap-2">
                      <button
                        type="button"
                        onClick={() => handleOpenSession(sess)}
                        className={`flex-1 min-w-0 text-left text-xs transition-colors cursor-pointer ${
                          isCurrent
                            ? 'font-semibold text-[#1B4332] dark:text-[#74C69D]'
                            : 'text-[#3C4B43] dark:text-[#B9C6BE] hover:text-[#14281E] dark:hover:text-[#F3F7F4]'
                        }`}
                      >
                        <p className="truncate">{sess.title}</p>
                        <p className="text-[11px] text-[#7A877F] dark:text-[#83948A] mt-0.5">
                          {sess.messages.filter((m) => m.role === 'user').length} msg ·{' '}
                          {sess.language.toUpperCase()}
                        </p>
                      </button>
                      <button
                        type="button"
                        onClick={() => handleDeleteSession(sess.id)}
                        aria-label={`Delete conversation ${sess.title}`}
                        className="p-1.5 rounded text-[#7A877F] hover:text-[#8E3524] dark:hover:text-[#F0ADA0] hover:bg-[#F4F0E8] dark:hover:bg-[#1C2A24] shrink-0 cursor-pointer"
                      >
                        <Trash2 className="w-3.5 h-3.5" aria-hidden="true" />
                      </button>
                    </li>
                  );
                })}
              </ul>
            )}
          </div>

          <div className="p-4 rounded-lg border border-[#E2DCD0] dark:border-[#24322B] bg-[#F4F0E8] dark:bg-[#151F1B] text-xs text-[#4A5951] dark:text-[#B5C4BA] leading-relaxed">
            {t.assistant.safetyNotice}
          </div>
        </aside>
      </div>
    </div>
  );
}
