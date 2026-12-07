import { useEffect, useRef, useState } from 'react';
import { AlertTriangle, Loader2, RotateCcw, Send, Sprout } from 'lucide-react';
import type { AssistantMessage, CropScan, LanguageCode } from '../../shared/types.ts';
import type { TranslationDictionary } from '../translations/index.ts';
import { getCropLocalizedName } from '../translations/index.ts';
import { krishitApi } from '../services/api.ts';

interface AssistantPageProps {
  scans: CropScan[];
  language: LanguageCode;
  t: TranslationDictionary;
  initialScanContextId?: string | null;
}

export function AssistantPage({
  scans,
  language,
  t,
  initialScanContextId,
}: AssistantPageProps) {
  const [selectedScanId, setSelectedScanId] = useState<string>(initialScanContextId ?? '');
  const [messages, setMessages] = useState<AssistantMessage[]>([
    {
      id: 'welcome',
      role: 'assistant',
      content: t.assistant.welcomeMessage,
      timestamp: new Date().toISOString(),
    },
  ]);
  const [input, setInput] = useState('');
  const [sending, setSending] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const scrollRef = useRef<HTMLDivElement | null>(null);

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
  }, [messages, sending]);

  const sendMessage = async (promptText: string) => {
    const trimmed = promptText.trim();
    if (!trimmed || sending) return;

    setErrorMsg(null);
    const userTurn: AssistantMessage = {
      id: `user-${Date.now()}`,
      role: 'user',
      content: trimmed,
      timestamp: new Date().toISOString(),
    };

    const historyForApi = messages
      .filter((m) => m.id !== 'welcome')
      .map((m) => ({ role: m.role, content: m.content }));

    setMessages((prev) => [...prev, userTurn]);
    setInput('');
    setSending(true);

    try {
      const response = await krishitApi.sendAssistantMessage({
        message: trimmed,
        language,
        history: historyForApi,
        scanId: selectedScanId || undefined,
      });

      setMessages((prev) => [
        ...prev,
        {
          id: `asst-${Date.now()}`,
          role: 'assistant',
          content: response.reply,
          timestamp: response.timestamp,
        },
      ]);
    } catch (err) {
      setErrorMsg(
        err instanceof Error
          ? err.message
          : 'Could not reach Krishit AI Assistant. Please try again.'
      );
    } finally {
      setSending(false);
    }
  };

  const handleReset = () => {
    setErrorMsg(null);
    setMessages([
      {
        id: 'welcome',
        role: 'assistant',
        content: t.assistant.welcomeMessage,
        timestamp: new Date().toISOString(),
      },
    ]);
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

        <button
          type="button"
          onClick={handleReset}
          className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-md border border-[#D4CCB9] dark:border-[#2F4138] bg-[#FFFFFF] dark:bg-[#141E19] text-xs font-medium hover:bg-[#F4F0E8] dark:hover:bg-[#1C2A24] self-start sm:self-auto whitespace-nowrap cursor-pointer"
        >
          <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
          <span>{t.assistant.clearChat}</span>
        </button>
      </div>

      {/* Main Assistant Split */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Chat Thread */}
        <section className="lg:col-span-8 rounded-lg border border-[#E2DCD0] dark:border-[#24322B] bg-[#FFFFFF] dark:bg-[#141E19] flex flex-col h-[580px]">
          {/* Scan Context Bar */}
          <div className="px-4 py-3 border-b border-[#ECE7DC] dark:border-[#223029] bg-[#FAF8F4] dark:bg-[#111915] flex flex-col sm:flex-row sm:items-center justify-between gap-2">
            <label htmlFor="assistant-scan-context" className="text-xs font-medium text-[#54635B] dark:text-[#A4B3AA]">
              {t.assistant.contextScanLabel}
            </label>
            <select
              id="assistant-scan-context"
              value={selectedScanId}
              onChange={(e) => setSelectedScanId(e.target.value)}
              className="text-xs px-2.5 py-1.5 rounded border border-[#DCD5C8] dark:border-[#283830] bg-[#FFFFFF] dark:bg-[#151F1B] text-[#18221D] dark:text-[#EEF2EF] max-w-xs cursor-pointer"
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
          <div ref={scrollRef} className="flex-1 overflow-y-auto p-5 space-y-4">
            {messages.map((msg) => {
              const isUser = msg.role === 'user';
              return (
                <div
                  key={msg.id}
                  className={`flex ${isUser ? 'justify-end' : 'justify-start'}`}
                >
                  <div
                    className={`max-w-[85%] rounded-lg px-4 py-3 text-sm leading-relaxed whitespace-pre-wrap ${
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
                    {msg.content}
                  </div>
                </div>
              );
            })}

            {sending && (
              <div className="flex justify-start">
                <div className="rounded-lg px-4 py-3 text-xs text-[#54635B] dark:text-[#A4B3AA] bg-[#F4F0E8] dark:bg-[#192620] border border-[#E6E0D5] dark:border-[#25362E] inline-flex items-center gap-2">
                  <Loader2 className="w-3.5 h-3.5 animate-spin" aria-hidden="true" />
                  <span>{t.assistant.thinkingText}</span>
                </div>
              </div>
            )}

            {errorMsg && (
              <div
                role="alert"
                className="p-3.5 rounded-md border border-[#D8B4A6] dark:border-[#5C342B] bg-[#FBF2EE] dark:bg-[#241614] text-xs text-[#7D2E1D] dark:text-[#F0ADA0] flex items-start gap-2"
              >
                <AlertTriangle className="w-4 h-4 shrink-0 mt-0.5" aria-hidden="true" />
                <span>{errorMsg}</span>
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
              className="flex-1 px-3.5 py-2.5 text-sm rounded-md border border-[#DCD5C8] dark:border-[#283830] bg-[#FAF8F4] dark:bg-[#111915] focus:outline-none focus:ring-2 focus:ring-[#2D6A4F]"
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

        {/* Right Sidebar: Suggested Prompts & Safety Notice */}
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
                  className="w-full text-left px-3.5 py-2.5 rounded-md border border-[#E2DCD0] dark:border-[#26362E] bg-[#FAF8F4] dark:bg-[#111915] hover:bg-[#EFEAE0] dark:hover:bg-[#1B2A23] text-xs text-[#2B3B33] dark:text-[#CEDAD2] transition-colors cursor-pointer"
                >
                  {question}
                </button>
              ))}
            </div>
          </div>

          <div className="p-4 rounded-lg border border-[#E2DCD0] dark:border-[#24322B] bg-[#F4F0E8] dark:bg-[#151F1B] text-xs text-[#4A5951] dark:text-[#B5C4BA] leading-relaxed">
            {t.assistant.safetyNotice}
          </div>
        </aside>
      </div>
    </div>
  );
}
