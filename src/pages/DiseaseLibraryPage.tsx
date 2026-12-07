import { useEffect, useMemo, useState } from 'react';
import { BookCheck, Search } from 'lucide-react';
import type { Advisory, DiseaseClass, LanguageCode } from '../../shared/types.ts';
import type { TranslationDictionary } from '../translations/index.ts';
import { getCropLocalizedName, getDiseaseLocalizedName } from '../translations/index.ts';
import { krishitApi } from '../services/api.ts';

interface DiseaseLibraryPageProps {
  diseases: DiseaseClass[];
  language: LanguageCode;
  t: TranslationDictionary;
  initialDiseaseId?: string | null;
}

export function DiseaseLibraryPage({
  diseases,
  language,
  t,
  initialDiseaseId,
}: DiseaseLibraryPageProps) {
  const [search, setSearch] = useState('');
  const [cropFilter, setCropFilter] = useState('all');
  const [selectedId, setSelectedId] = useState<string>(initialDiseaseId || 'tomato_early_blight');
  const [advisories, setAdvisories] = useState<Advisory[]>([]);

  useEffect(() => {
    if (initialDiseaseId && diseases.some((d) => d.id === initialDiseaseId)) {
      setSelectedId(initialDiseaseId);
    }
  }, [initialDiseaseId, diseases]);

  const filteredDiseases = useMemo(() => {
    const q = search.trim().toLowerCase();
    return diseases.filter((d) => {
      if (cropFilter !== 'all' && d.crop_id !== cropFilter) return false;
      if (!q) return true;
      return (
        d.disease_name.toLowerCase().includes(q) ||
        d.crop_name.toLowerCase().includes(q) ||
        d.pathogen_name.toLowerCase().includes(q) ||
        d.common_visible_symptoms.some((s) => s.toLowerCase().includes(q))
      );
    });
  }, [diseases, search, cropFilter]);

  const activeDisease = useMemo(
    () =>
      filteredDiseases.find((d) => d.id === selectedId) ??
      diseases.find((d) => d.id === selectedId) ??
      filteredDiseases[0] ??
      null,
    [filteredDiseases, diseases, selectedId]
  );

  useEffect(() => {
    if (!activeDisease) {
      setAdvisories([]);
      return;
    }
    let cancelled = false;
    krishitApi
      .getAdvisories(activeDisease.id, language)
      .then((list) => {
        if (!cancelled) setAdvisories(list);
      })
      .catch(() => {
        if (!cancelled) setAdvisories([]);
      });
    return () => {
      cancelled = true;
    };
  }, [activeDisease, language]);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl sm:text-3xl font-semibold text-[#14281E] dark:text-[#F3F7F4]">
          {t.diseases.pageTitle}
        </h1>
        <p className="mt-1.5 text-sm text-[#54635B] dark:text-[#A4B3AA]">
          {t.diseases.pageSubtitle}
        </p>
      </div>

      {/* Reference Distinction Notice */}
      <div className="p-4 rounded-lg border border-[#E2DCD0] dark:border-[#24322B] bg-[#F4F0E8] dark:bg-[#151F1B] flex items-start gap-3 text-xs text-[#425048] dark:text-[#B9C6BE]">
        <BookCheck className="w-4 h-4 text-[#2D6A4F] dark:text-[#74C69D] shrink-0 mt-0.5" aria-hidden="true" />
        <span>{t.diseases.educationalNotice}</span>
      </div>

      {/* Search & Crop Filter */}
      <div className="flex flex-col sm:flex-row gap-3">
        <div className="relative flex-1">
          <Search
            className="w-4 h-4 text-[#6B7870] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
            aria-hidden="true"
          />
          <input
            type="search"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder={t.diseases.searchPlaceholder}
            aria-label={t.diseases.searchPlaceholder}
            className="w-full pl-9 pr-3 py-2 text-sm rounded-md border border-[#DCD5C8] dark:border-[#27362E] bg-[#FFFFFF] dark:bg-[#141E19] focus:outline-none focus:ring-2 focus:ring-[#2D6A4F]"
          />
        </div>

        <div className="inline-flex items-center gap-1 p-1 rounded-md border border-[#E2DCD0] dark:border-[#24322B] bg-[#F4F0E8] dark:bg-[#131C18] self-start">
          {(['all', 'tomato', 'potato', 'bell_pepper'] as const).map((cropKey) => {
            const active = cropFilter === cropKey;
            return (
              <button
                key={cropKey}
                type="button"
                onClick={() => setCropFilter(cropKey)}
                className={`px-3 py-1.5 text-xs font-medium rounded transition-colors whitespace-nowrap cursor-pointer ${
                  active
                    ? 'bg-[#1B4332] text-[#FAF8F4] dark:bg-[#2D6A4F]'
                    : 'text-[#3C4B43] dark:text-[#B9C6BE] hover:text-[#14281E]'
                }`}
              >
                {cropKey === 'all' ? t.diseases.allCrops : getCropLocalizedName(cropKey, language)}
              </button>
            );
          })}
        </div>
      </div>

      {/* Master-Detail Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left List */}
        <div className="lg:col-span-4 rounded-lg border border-[#E2DCD0] dark:border-[#24322B] bg-[#FFFFFF] dark:bg-[#141E19] overflow-hidden">
          {filteredDiseases.length === 0 ? (
            <p className="p-6 text-xs text-[#647169]">No matching disease entries found.</p>
          ) : (
            <ul className="divide-y divide-[#ECE7DC] dark:divide-[#223029]">
              {filteredDiseases.map((disease) => {
                const selected = activeDisease?.id === disease.id;
                return (
                  <li key={disease.id}>
                    <button
                      type="button"
                      onClick={() => setSelectedId(disease.id)}
                      aria-current={selected ? 'true' : undefined}
                      className={`w-full px-4 py-3.5 text-left transition-colors cursor-pointer ${
                        selected
                          ? 'bg-[#EDF3EF] dark:bg-[#1C2C24]'
                          : 'hover:bg-[#FAF8F4] dark:hover:bg-[#18241E]'
                      }`}
                    >
                      <p className="text-xs text-[#647169] dark:text-[#96A69C]">
                        {getCropLocalizedName(disease.crop_id, language)} · {disease.pathogen_type}
                      </p>
                      <p className="text-sm font-semibold text-[#14281E] dark:text-[#F3F7F4] mt-0.5">
                        {getDiseaseLocalizedName(disease.disease_name, language)}
                      </p>
                    </button>
                  </li>
                );
              })}
            </ul>
          )}
        </div>

        {/* Right Detail Panel */}
        <article className="lg:col-span-8 p-6 sm:p-7 rounded-lg border border-[#E2DCD0] dark:border-[#24322B] bg-[#FFFFFF] dark:bg-[#141E19]">
          {!activeDisease ? (
            <p className="text-sm text-[#647169]">Select a disease entry to inspect details.</p>
          ) : (
            <div className="space-y-6">
              <div className="pb-5 border-b border-[#ECE7DC] dark:border-[#223029]">
                <p className="text-xs text-[#2D6A4F] dark:text-[#74C69D] font-medium">
                  {getCropLocalizedName(activeDisease.crop_id, language)} · {activeDisease.pathogen_type} ·{' '}
                  {t.diseases.verifiedRefLabel}
                </p>
                <h2 className="text-2xl font-semibold text-[#14281E] dark:text-[#F3F7F4] mt-1">
                  {getDiseaseLocalizedName(activeDisease.disease_name, language)}
                </h2>
                <p className="text-xs text-[#647169] dark:text-[#96A69C] mt-1 italic">
                  {activeDisease.pathogen_name}
                </p>
              </div>

              {/* Localized Advisory if present */}
              {advisories.length > 0 && (
                <div className="p-4 rounded-md border border-[#E2DCD0] dark:border-[#24322B] bg-[#FAF8F4] dark:bg-[#111915] space-y-2">
                  <p className="text-xs font-semibold text-[#1B4332] dark:text-[#74C69D]">
                    {t.diseases.localizedAdvisory}
                  </p>
                  <p className="text-sm text-[#2E3C35] dark:text-[#D5E0D9] leading-relaxed">
                    {advisories[0].content}
                  </p>
                </div>
              )}

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <h3 className="text-sm font-semibold text-[#14281E] dark:text-[#F3F7F4] mb-2">
                    {t.diseases.symptoms}
                  </h3>
                  <ul className="list-disc pl-5 space-y-1.5 text-sm text-[#3A4841] dark:text-[#C5D3CA]">
                    {activeDisease.common_visible_symptoms.map((s, idx) => (
                      <li key={idx}>{s}</li>
                    ))}
                  </ul>
                </div>

                <div>
                  <h3 className="text-sm font-semibold text-[#14281E] dark:text-[#F3F7F4] mb-2">
                    {t.diseases.causes}
                  </h3>
                  <ul className="list-disc pl-5 space-y-1.5 text-sm text-[#3A4841] dark:text-[#C5D3CA]">
                    {activeDisease.general_causes.map((c, idx) => (
                      <li key={idx}>{c}</li>
                    ))}
                  </ul>
                </div>

                <div>
                  <h3 className="text-sm font-semibold text-[#14281E] dark:text-[#F3F7F4] mb-2">
                    {t.diseases.riskFactors}
                  </h3>
                  <ul className="list-disc pl-5 space-y-1.5 text-sm text-[#3A4841] dark:text-[#C5D3CA]">
                    {activeDisease.environmental_risk_factors.map((r, idx) => (
                      <li key={idx}>{r}</li>
                    ))}
                  </ul>
                </div>

                <div>
                  <h3 className="text-sm font-semibold text-[#14281E] dark:text-[#F3F7F4] mb-2">
                    {t.diseases.prevention}
                  </h3>
                  <ul className="list-disc pl-5 space-y-1.5 text-sm text-[#3A4841] dark:text-[#C5D3CA]">
                    {activeDisease.preventive_practices.map((p, idx) => (
                      <li key={idx}>{p}</li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="pt-4 border-t border-[#ECE7DC] dark:border-[#223029]">
                <h3 className="text-sm font-semibold text-[#14281E] dark:text-[#F3F7F4] mb-2">
                  {t.diseases.expertHelp}
                </h3>
                <ul className="list-disc pl-5 space-y-1.5 text-sm text-[#3A4841] dark:text-[#C5D3CA]">
                  {activeDisease.when_to_seek_expert.map((item, idx) => (
                    <li key={idx}>{item}</li>
                  ))}
                </ul>
                <p className="mt-4 text-xs text-[#6B7870] dark:text-[#8E9E94]">
                  Reference Source: {activeDisease.source_reference} ({activeDisease.verification_status})
                </p>
              </div>
            </div>
          )}
        </article>
      </div>
    </div>
  );
}
