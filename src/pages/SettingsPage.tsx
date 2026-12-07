import { useEffect, useState } from 'react';
import { Cpu, Database, Moon, RotateCcw, Sun } from 'lucide-react';
import type { LanguageCode, ModelVersion } from '../../shared/types.ts';
import type { TranslationDictionary } from '../translations/index.ts';
import { krishitApi } from '../services/api.ts';

interface SettingsPageProps {
  theme: 'light' | 'dark';
  onSetTheme: (theme: 'light' | 'dark') => void;
  language: LanguageCode;
  onLanguageChange: (lang: LanguageCode) => void;
  userName: string;
  userRegion: string;
  onUpdateProfile: (name: string, region: string) => void;
  storageMode: string;
  geminiConfigured: boolean;
  t: TranslationDictionary;
  onResetDemoData: () => Promise<void>;
}

export function SettingsPage({
  theme,
  onSetTheme,
  language,
  onLanguageChange,
  userName,
  userRegion,
  onUpdateProfile,
  storageMode,
  geminiConfigured,
  t,
  onResetDemoData,
}: SettingsPageProps) {
  const [nameInput, setNameInput] = useState(userName);
  const [regionInput, setRegionInput] = useState(userRegion);
  const [profileSaved, setProfileSaved] = useState(false);
  const [resetting, setResetting] = useState(false);
  const [resetMessage, setResetMessage] = useState<string | null>(null);
  const [models, setModels] = useState<ModelVersion[]>([]);
  const [separationNotice, setSeparationNotice] = useState<string>('');

  useEffect(() => {
    let active = true;
    krishitApi
      .getModelInfo()
      .then((res) => {
        if (active) {
          setModels(res.models);
          setSeparationNotice(res.separation_notice);
        }
      })
      .catch(() => {
        // Ignore non-fatal load failure
      });
    return () => {
      active = false;
    };
  }, []);

  const handleSaveProfile = (e: React.FormEvent) => {
    e.preventDefault();
    if (!nameInput.trim()) return;
    onUpdateProfile(nameInput.trim(), regionInput.trim() || 'Gujarat, India');
    setProfileSaved(true);
    setTimeout(() => setProfileSaved(false), 2500);
  };

  const handleReset = async () => {
    setResetting(true);
    setResetMessage(null);
    try {
      await onResetDemoData();
      setResetMessage(t.settings.resetDemoDone);
    } finally {
      setResetting(false);
    }
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl sm:text-3xl font-semibold text-[#14281E] dark:text-[#F3F7F4]">
          {t.settings.pageTitle}
        </h1>
        <p className="mt-1.5 text-sm text-[#54635B] dark:text-[#A4B3AA]">
          {t.settings.pageSubtitle}
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Theme & Language */}
        <section className="p-6 rounded-lg border border-[#E2DCD0] dark:border-[#24322B] bg-[#FFFFFF] dark:bg-[#141E19] space-y-6">
          <div>
            <h2 className="text-base font-semibold text-[#14281E] dark:text-[#F3F7F4] mb-3">
              {t.settings.appearanceTitle}
            </h2>
            <div className="inline-flex items-center gap-1 p-1 rounded-md border border-[#E2DCD0] dark:border-[#24322B] bg-[#F4F0E8] dark:bg-[#111915]">
              <button
                type="button"
                onClick={() => onSetTheme('light')}
                className={`inline-flex items-center gap-2 px-4 py-2 text-xs font-medium rounded transition-colors cursor-pointer ${
                  theme === 'light'
                    ? 'bg-[#1B4332] text-[#FAF8F4]'
                    : 'text-[#3C4B43] dark:text-[#B9C6BE]'
                }`}
              >
                <Sun className="w-3.5 h-3.5" aria-hidden="true" />
                <span>{t.topbar.themeLight}</span>
              </button>
              <button
                type="button"
                onClick={() => onSetTheme('dark')}
                className={`inline-flex items-center gap-2 px-4 py-2 text-xs font-medium rounded transition-colors cursor-pointer ${
                  theme === 'dark'
                    ? 'bg-[#2D6A4F] text-[#FAF8F4]'
                    : 'text-[#3C4B43] dark:text-[#B9C6BE]'
                }`}
              >
                <Moon className="w-3.5 h-3.5" aria-hidden="true" />
                <span>{t.topbar.themeDark}</span>
              </button>
            </div>
          </div>

          <div className="pt-4 border-t border-[#ECE7DC] dark:border-[#223029]">
            <h2 className="text-base font-semibold text-[#14281E] dark:text-[#F3F7F4] mb-3">
              {t.settings.languageTitle}
            </h2>
            <div className="grid grid-cols-3 gap-2">
              {([
                { code: 'en', label: 'English' },
                { code: 'gu', label: 'ગુજરાતી' },
                { code: 'hi', label: 'हिन्दी' },
              ] as const).map((opt) => (
                <button
                  key={opt.code}
                  type="button"
                  onClick={() => onLanguageChange(opt.code)}
                  className={`py-2.5 px-3 rounded-md border text-xs font-medium transition-colors cursor-pointer ${
                    language === opt.code
                      ? 'border-[#1B4332] bg-[#1B4332] text-[#FAF8F4] dark:border-[#74C69D] dark:bg-[#2D6A4F]'
                      : 'border-[#DCD5C8] dark:border-[#283830] bg-[#FAF8F4] dark:bg-[#111915] hover:bg-[#EFEAE0] dark:hover:bg-[#1B2A23]'
                  }`}
                >
                  {opt.label}
                </button>
              ))}
            </div>
          </div>
        </section>

        {/* Demo Profile */}
        <section className="p-6 rounded-lg border border-[#E2DCD0] dark:border-[#24322B] bg-[#FFFFFF] dark:bg-[#141E19]">
          <h2 className="text-base font-semibold text-[#14281E] dark:text-[#F3F7F4] mb-1">
            {t.settings.profileTitle}
          </h2>
          <p className="text-xs text-[#647169] dark:text-[#96A69C] mb-4">
            Authentication is not enabled in this local prototype; preferences are stored for the active Demo Farmer profile.
          </p>

          <form onSubmit={handleSaveProfile} className="space-y-3.5">
            <div>
              <label htmlFor="farmer-name" className="block text-xs font-medium mb-1">
                Farmer / Researcher Name
              </label>
              <input
                id="farmer-name"
                type="text"
                value={nameInput}
                onChange={(e) => setNameInput(e.target.value)}
                className="w-full px-3 py-2 text-sm rounded-md border border-[#DCD5C8] dark:border-[#283830] bg-[#FAF8F4] dark:bg-[#111915]"
              />
            </div>
            <div>
              <label htmlFor="farmer-region" className="block text-xs font-medium mb-1">
                Farm Region / District
              </label>
              <input
                id="farmer-region"
                type="text"
                value={regionInput}
                onChange={(e) => setRegionInput(e.target.value)}
                className="w-full px-3 py-2 text-sm rounded-md border border-[#DCD5C8] dark:border-[#283830] bg-[#FAF8F4] dark:bg-[#111915]"
              />
            </div>
            <div className="flex items-center gap-3 pt-1">
              <button
                type="submit"
                className="px-4 py-2 rounded-md bg-[#1B4332] dark:bg-[#2D6A4F] text-[#FAF8F4] text-xs font-medium cursor-pointer"
              >
                Save Profile
              </button>
              {profileSaved && (
                <span className="text-xs text-[#2D6A4F] dark:text-[#74C69D]">Saved</span>
              )}
            </div>
          </form>
        </section>
      </div>

      {/* Persistence & Service Readiness */}
      <section className="p-6 rounded-lg border border-[#E2DCD0] dark:border-[#24322B] bg-[#FFFFFF] dark:bg-[#141E19] space-y-4">
        <div className="flex items-center gap-2">
          <Database className="w-4 h-4 text-[#2D6A4F] dark:text-[#74C69D]" aria-hidden="true" />
          <h2 className="text-base font-semibold text-[#14281E] dark:text-[#F3F7F4]">
            {t.settings.storageTitle}
          </h2>
        </div>

        <dl className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs">
          <div className="p-3.5 rounded-md bg-[#FAF8F4] dark:bg-[#111915] border border-[#E7E2D8] dark:border-[#223029]">
            <dt className="text-[#647169] dark:text-[#96A69C]">Active Storage Layer</dt>
            <dd className="font-medium text-sm mt-1">{storageMode}</dd>
          </div>
          <div className="p-3.5 rounded-md bg-[#FAF8F4] dark:bg-[#111915] border border-[#E7E2D8] dark:border-[#223029]">
            <dt className="text-[#647169] dark:text-[#96A69C]">Server-Side Gemini API</dt>
            <dd className="font-medium text-sm mt-1">
              {geminiConfigured ? 'Configured on Server' : 'Not Configured (Set in Secrets)'}
            </dd>
          </div>
          <div className="p-3.5 rounded-md bg-[#FAF8F4] dark:bg-[#111915] border border-[#E7E2D8] dark:border-[#223029]">
            <dt className="text-[#647169] dark:text-[#96A69C]">Uploaded Image Storage</dt>
            <dd className="font-medium text-sm mt-1">Persisted via /api/uploads on local server disk</dd>
          </div>
        </dl>

        <div className="flex flex-wrap items-center gap-3 pt-1">
          <button
            type="button"
            disabled={resetting}
            onClick={() => void handleReset()}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-md border border-[#D4CCB9] dark:border-[#2F4138] text-xs font-medium hover:bg-[#F4F0E8] dark:hover:bg-[#1C2A24] disabled:opacity-50 cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
            <span>{t.settings.resetDemoButton}</span>
          </button>
          {resetMessage && (
            <span className="text-xs text-[#2D6A4F] dark:text-[#74C69D]">{resetMessage}</span>
          )}
        </div>
      </section>

      {/* Future Machine Learning Model Architecture */}
      <section className="p-6 rounded-lg border border-[#E2DCD0] dark:border-[#24322B] bg-[#FFFFFF] dark:bg-[#141E19] space-y-4">
        <div className="flex items-start gap-2.5">
          <Cpu className="w-4 h-4 text-[#2D6A4F] dark:text-[#74C69D] mt-1 shrink-0" aria-hidden="true" />
          <div>
            <h2 className="text-base font-semibold text-[#14281E] dark:text-[#F3F7F4]">
              {t.settings.mlArchitectureTitle}
            </h2>
            <p className="text-xs text-[#54635B] dark:text-[#A4B3AA] mt-0.5">
              {separationNotice || t.settings.mlArchitectureSubtitle}
            </p>
          </div>
        </div>

        <div className="divide-y divide-[#ECE7DC] dark:divide-[#223029]">
          {models.map((mdl) => (
            <div key={mdl.id} className="py-4 first:pt-1 last:pb-0 space-y-1.5">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <p className="text-sm font-semibold text-[#14281E] dark:text-[#F3F7F4]">
                  {mdl.model_name}
                </p>
                <span className="text-xs font-mono-tabular text-[#5E6B63] dark:text-[#96A69C]">
                  {mdl.role} · {mdl.status}
                </span>
              </div>
              <p className="text-xs text-[#3A4841] dark:text-[#C5D3CA]">
                <strong>Architecture:</strong> {mdl.architecture}
              </p>
              <p className="text-xs text-[#54635B] dark:text-[#A4B3AA]">
                <strong>Dataset & Evaluation Plan:</strong> {mdl.dataset_plan}
              </p>
              <p className="text-xs text-[#6B7870] dark:text-[#8E9E94]">
                <strong>Evaluation Metrics:</strong> {mdl.evaluation_metrics.status}
              </p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
