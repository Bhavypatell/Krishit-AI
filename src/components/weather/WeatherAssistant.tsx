import { useMemo, useRef, useState } from 'react';
import {
  AlertCircle,
  Loader2,
  MessageSquareText,
  RotateCcw,
  Send,
  Trash2,
} from 'lucide-react';
import type {
  AssistantMessage,
  LanguageCode,
  LiveWeatherPayload,
  WeatherCropId,
} from '../../../shared/types.ts';
import { buildWeatherContextForAssistant } from '../../../shared/weatherIntelligence.ts';
import {
  getCropLocalizedName,
  type TranslationDictionary,
} from '../../translations/index.ts';
import { krishitApi } from '../../services/api.ts';

interface WeatherAssistantProps {
  weather: LiveWeatherPayload;
  selectedCrop: WeatherCropId;
  language: LanguageCode;
  t: TranslationDictionary;
}

export function WeatherAssistant({
  weather,
  selectedCrop,
  language,
  t,
}: WeatherAssistantProps) {
  const [messages, setMessages] = useState<AssistantMessage[]>([]);
  const [input, setInput] = useState('');
  const [sending, setSending] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [lastFailedPrompt, setLastFailedPrompt] = useState<string | null>(null);
  const inFlightRef = useRef(false);

  const weatherContext = useMemo(
    () => buildWeatherContextForAssistant(weather, selectedCrop),
    [weather, selectedCrop]
  );

  const handleSend = async (promptOverride?: string, isRetry = false) => {
    const question = (promptOverride ?? input).trim();
    if (!question || sending || inFlightRef.current) return;

    inFlightRef.current = true;
    setSending(true);
    setError(null);
    setLastFailedPrompt(null);

    const priorHistory = messages.map((m) => ({ role: m.role, content: m.content }));

    if (!isRetry) {
      const userMessage: AssistantMessage = {
        id: `wu-${Date.now()}`,
        role: 'user',
        content: question,
        timestamp: new Date().toISOString(),
      };
      setMessages((prev) => [...prev, userMessage]);
      setInput('');
    }

    try {
      const response = await krishitApi.sendAssistantMessage({
        message: question,
        language,
        history: priorHistory,
        weatherContext,
      });

      const assistantMsg: AssistantMessage = {
        id: `wa-${Date.now()}`,
        role: 'assistant',
        content: response.reply,
        timestamp: response.timestamp,
        followUpQuestions: response.follow_up_questions,
        uncertaintyNote: response.uncertainty_note,
        expertReferralNeeded: response.expert_referral_needed,
      };
      setMessages((prev) => [...prev, assistantMsg]);
    } catch (err) {
      const errMsg =
        err instanceof Error
          ? err.message
          : 'Unable to reach Krishit AI Assistant right now. Please click Retry.';
      setError(errMsg);
      setLastFailedPrompt(question);
    } finally {
      inFlightRef.current = false;
      setSending(false);
    }
  };

  return (
    <section
      aria-label={t.weather.assistantTitle}
      data-testid="weather-assistant-section"
      className="p-5 sm:p-6 rounded-lg border border-[#E2DCD0] dark:border-[#24322B] bg-[#FFFFFF] dark:bg-[#141E19] space-y-4"
    >
      <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3 border-b border-[#ECE7DC] dark:border-[#223029] pb-4">
        <div className="flex items-start gap-2.5">
          <div className="p-2 rounded-md border border-[#ECE7DC] dark:border-[#223029] bg-[#FAF8F4] dark:bg-[#101915] shrink-0 mt-0.5">
            <MessageSquareText className="w-4 h-4 text-[#1B4332] dark:text-[#74C69D]" aria-hidden="true" />
          </div>
          <div>
            <h2 className="text-xl font-semibold text-[#14281E] dark:text-[#F3F7F4]">
              {t.weather.assistantTitle}
            </h2>
            <p className="text-xs sm:text-sm text-[#5E6B63] dark:text-[#96A69C] mt-0.5">
              {t.weather.assistantSubtitle}
            </p>
            <p className="text-[11px] font-mono-tabular text-[#2D6A4F] dark:text-[#74C69D] mt-1">
              Live context: {weatherContext.location_name} · {weather.current.temperature_c}°C ·{' '}
              {weather.current.relative_humidity_percent}% RH · {getCropLocalizedName(selectedCrop, language)}
            </p>
          </div>
        </div>

        {messages.length > 0 && (
          <button
            type="button"
            onClick={() => {
              setMessages([]);
              setError(null);
              setLastFailedPrompt(null);
            }}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md border border-[#DCD5C8] dark:border-[#283830] text-xs font-medium text-[#4A5951] dark:text-[#B5C4BA] hover:bg-[#F4F0E8] dark:hover:bg-[#1C2A24] transition-colors shrink-0 cursor-pointer"
          >
            <Trash2 className="w-3.5 h-3.5" aria-hidden="true" />
            <span>{t.weather.assistantClear}</span>
          </button>
        )}
      </div>

      {/* Starter Weather Questions */}
      <div className="flex flex-wrap gap-2">
        {t.weather.assistantStarterQuestions.map((question) => (
          <button
            key={question}
            type="button"
            disabled={sending}
            onClick={() => void handleSend(question)}
            className="px-3 py-1.5 rounded-md border border-[#DCD5C8] dark:border-[#283830] bg-[#FAF8F4] dark:bg-[#101915] hover:bg-[#EFEAE0] dark:hover:bg-[#1B2A23] text-xs text-[#2C3A33] dark:text-[#D5E1DA] text-left transition-colors cursor-pointer disabled:opacity-50"
          >
            {question}
          </button>
        ))}
      </div>

      {/* Conversation Feed */}
      {messages.length > 0 && (
        <div
          data-testid="weather-assistant-messages"
          className="space-y-3 max-h-[380px] overflow-y-auto pr-1"
        >
          {messages.map((msg) => (
            <div
              key={msg.id}
              className={`p-3.5 rounded-md text-sm leading-relaxed ${
                msg.role === 'user'
                  ? 'ml-auto max-w-2xl bg-[#1B4332] dark:bg-[#2D6A4F] text-[#FAF8F4]'
                  : 'mr-auto max-w-3xl border border-[#ECE7DC] dark:border-[#223029] bg-[#FAF8F4] dark:bg-[#101915] text-[#18221D] dark:text-[#EEF2EF]'
              }`}
            >
              <p className="whitespace-pre-line">{msg.content}</p>

              {msg.uncertaintyNote && (
                <p className="mt-2.5 pt-2 border-t border-[#E2DCD0] dark:border-[#24322B] text-xs text-[#6E4D14] dark:text-[#E2B25E]">
                  {msg.uncertaintyNote}
                </p>
              )}

              {msg.followUpQuestions && msg.followUpQuestions.length > 0 && (
                <div className="mt-3 pt-2.5 border-t border-[#E2DCD0] dark:border-[#24322B] flex flex-wrap gap-1.5">
                  {msg.followUpQuestions.map((fq) => (
                    <button
                      key={fq}
                      type="button"
                      disabled={sending}
                      onClick={() => void handleSend(fq)}
                      className="px-2.5 py-1 rounded border border-[#D4CCB9] dark:border-[#2C3E35] bg-[#FFFFFF] dark:bg-[#141E19] hover:bg-[#F4F0E8] dark:hover:bg-[#1C2A24] text-xs text-[#1B4332] dark:text-[#74C69D] text-left cursor-pointer disabled:opacity-50"
                    >
                      {fq}
                    </button>
                  ))}
                </div>
              )}
            </div>
          ))}

          {sending && (
            <div className="flex items-center gap-2 text-xs text-[#5E6B63] dark:text-[#96A69C] px-1">
              <Loader2 className="w-3.5 h-3.5 animate-spin text-[#2D6A4F] dark:text-[#74C69D]" aria-hidden="true" />
              <span>{t.weather.assistantThinking}</span>
            </div>
          )}
        </div>
      )}

      {sending && messages.length === 0 && (
        <div className="flex items-center gap-2 text-xs text-[#5E6B63] dark:text-[#96A69C] px-1">
          <Loader2 className="w-3.5 h-3.5 animate-spin text-[#2D6A4F] dark:text-[#74C69D]" aria-hidden="true" />
          <span>{t.weather.assistantThinking}</span>
        </div>
      )}

      {error && (
        <div
          role="alert"
          className="p-3 rounded-md border border-[#E5C6B8] dark:border-[#4D2E25] bg-[#FDF4F0] dark:bg-[#231512] flex flex-wrap items-center justify-between gap-2 text-xs text-[#8C3718] dark:text-[#E5A383]"
        >
          <span className="flex items-center gap-2">
            <AlertCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span>{error}</span>
          </span>
          {lastFailedPrompt && (
            <button
              type="button"
              onClick={() => void handleSend(lastFailedPrompt, true)}
              className="inline-flex items-center gap-1 px-2.5 py-1 rounded border border-[#C9917A] dark:border-[#6B3F33] font-medium hover:bg-[#F8E7DF] dark:hover:bg-[#311D18] cursor-pointer"
            >
              <RotateCcw className="w-3 h-3" aria-hidden="true" />
              <span>{t.assistant.retryButton}</span>
            </button>
          )}
        </div>
      )}

      {/* Input Form */}
      <form
        onSubmit={(e) => {
          e.preventDefault();
          void handleSend();
        }}
        className="flex items-center gap-2"
      >
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder={t.weather.assistantPlaceholder}
          aria-label={t.weather.assistantPlaceholder}
          disabled={sending}
          data-testid="weather-assistant-input"
          className="flex-1 min-w-0 px-3.5 py-2.5 text-sm rounded-md border border-[#DCD5C8] dark:border-[#283830] bg-[#FAF8F4] dark:bg-[#0E1512] text-[#18221D] dark:text-[#EEF2EF] placeholder:text-[#76847C] focus:outline-none focus:border-[#1B4332] dark:focus:border-[#74C69D]"
        />
        <button
          type="submit"
          disabled={sending || !input.trim()}
          data-testid="weather-assistant-send-btn"
          className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-md bg-[#1B4332] hover:bg-[#143326] dark:bg-[#2D6A4F] dark:hover:bg-[#388060] text-sm font-medium text-[#FAF8F4] transition-colors shrink-0 cursor-pointer disabled:opacity-50"
        >
          {sending ? (
            <Loader2 className="w-4 h-4 animate-spin" aria-hidden="true" />
          ) : (
            <Send className="w-4 h-4" aria-hidden="true" />
          )}
          <span>{t.weather.assistantSend}</span>
        </button>
      </form>

      <p className="text-[11px] text-[#647169] dark:text-[#96A69C] leading-relaxed">
        {t.weather.assistantSafetyNote}
      </p>
    </section>
  );
}
