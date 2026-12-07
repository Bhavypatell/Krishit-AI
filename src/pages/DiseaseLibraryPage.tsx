import { useEffect, useMemo, useRef, useState } from 'react';
import { ArrowRight, BookCheck, Search, Sprout } from 'lucide-react';
import type {
  Advisory,
  CropCategory,
  CropInfo,
  DiseaseClass,
  LanguageCode,
} from '../../shared/types.ts';
import type { TranslationDictionary } from '../translations/index.ts';
import {
  getCategoryLocalizedName,
  getCropLocalizedName,
  getDiseaseLocalizedName,
} from '../translations/index.ts';
import { krishitApi } from '../services/api.ts';

const CATEGORIES: Array<'all' | CropCategory> = [
  'all',
  'Cereals',
  'Pulses',
  'Vegetables',
  'Fruits',
  'Cash Crops',
];

interface DiseaseLibraryPageProps {
  crops: CropInfo[];
  diseases: DiseaseClass[];
  language: LanguageCode;
  t: TranslationDictionary;
  initialDiseaseId?: string | null;
  onOpenCrop: (cropId: string) => void;
}

export function DiseaseLibraryPage({
  crops,
  diseases,
  language,
  t,
  initialDiseaseId,
  onOpenCrop,
}: DiseaseLibraryPageProps) {
  const [search, setSearch] = useState('');
  const [categoryFilter, setCategoryFilter] = useState<'all' | CropCategory>('all');
  const [cropFilter, setCropFilter] = useState('all');
  const [selectedId, setSelectedId] = useState<string>(initialDiseaseId || 'tomato_early_blight');
  const [advisories, setAdvisories] = useState<Advisory[]>([]);
  const detailRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    if (initialDiseaseId && diseases.some((d) => d.id === initialDiseaseId)) {
      setSelectedId(initialDiseaseId);
    }
  }, [initialDiseaseId, diseases]);

  // Crops available in the crop dropdown, scoped to the chosen category
  const cropOptions = useMemo(() => {
    if (categoryFilter === 'all') return crops;
    return crops.filter((c) => c.category === categoryFilter);
  }, [crops, categoryFilter]);

  useEffect(() => {
    if (
      cropFilter !== 'all' &&
      !cropOptions.some((c) => c.id === cropFilter)
    ) {
      setCropFilter('all');
    }
  }, [cropOptions, cropFilter]);

  const filteredDiseases = useMemo(() => {
    const q = search.trim().toLowerCase();
    return diseases.filter((d) => {
      if (categoryFilter !== 'all' && d.crop_category !== categoryFilter) return false;
      if (cropFilter !== 'all' && d.crop_id !== cropFilter) return false;
      if (!q) return true;
      return (
        d.disease_name.toLowerCase().includes(q) ||
        d.crop_name.toLowerCase().includes(q) ||
        d.crop_category.toLowerCase().includes(q) ||
        d.pathogen_name.toLowerCase().includes(q) ||
        d.pathogen_type.toLowerCase().includes(q) ||
        (d.localized_names?.gu.toLowerCase().includes(q) ?? false) ||
        (d.localized_names?.hi.toLowerCase().includes(q) ?? false) ||
        d.common_visible_symptoms.some((s) => s.toLowerCase().includes(q)) ||
        d.spread_conditions.some((sc) => sc.toLowerCase().includes(q))
      );
    });
  }, [diseases, search, categoryFilter, cropFilter]);

  const activeDisease = useMemo(
    () =>
      filteredDiseases.find((d) => d.id === selectedId) ??
      diseases.find((d) => d.id === selectedId) ??
      filteredDiseases[0] ??
      null,
    [filteredDiseases, diseases, selectedId]
  );

  const relatedCrop = useMemo(
    () => (activeDisease ? crops.find((c) => c.id === activeDisease.crop_id) ?? null : null),
    [activeDisease, crops]
  );

  const relatedDiseases = useMemo(() => {
    if (!activeDisease) return [];
    const sameCrop = diseases.filter(
      (d) => d.crop_id === activeDisease.crop_id && d.id !== activeDisease.id
    );
    const sameCategory = diseases.filter(
      (d) =>
        d.crop_category === activeDisease.crop_category &&
        d.crop_id !== activeDisease.crop_id &&
        d.id !== activeDisease.id &&
        d.pathogen_type !== 'Healthy Baseline'
    );
    return [...sameCrop, ...sameCategory].slice(0, 4);
  }, [activeDisease, diseases]);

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

  const handleSelectDisease = (id: string) => {
    setSelectedId(id);
    if (typeof window !== 'undefined' && window.innerWidth < 1024) {
      setTimeout(() => {
        detailRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }, 60);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
        <div>
          <h1 className="text-2xl sm:text-3xl font-semibold text-[#14281E] dark:text-[#F3F7F4]">
            {t.diseases.pageTitle}
          </h1>
          <p className="mt-1.5 text-sm text-[#54635B] dark:text-[#A4B3AA]">
            {t.diseases.pageSubtitle}
          </p>
        </div>
        <p className="text-xs font-mono-tabular text-[#647169] dark:text-[#96A69C] whitespace-nowrap">
          {filteredDiseases.length} / {diseases.length}
        </p>
      </div>

      {/* Reference Distinction Notice */}
      <div className="p-4 rounded-lg border border-[#E2DCD0] dark:border-[#24322B] bg-[#F4F0E8] dark:bg-[#151F1B] flex items-start gap-3 text-xs text-[#425048] dark:text-[#B9C6BE]">
        <BookCheck className="w-4 h-4 text-[#2D6A4F] dark:text-[#74C69D] shrink-0 mt-0.5" aria-hidden="true" />
        <span>{t.diseases.educationalNotice}</span>
      </div>

      {/* Search, Category Tabs & Crop Dropdown */}
      <div className="space-y-3">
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
              className="w-full pl-9 pr-3 py-2.5 text-sm rounded-md border border-[#DCD5C8] dark:border-[#27362E] bg-[#FFFFFF] dark:bg-[#141E19] text-[#18221D] dark:text-[#EEF2EF] focus:outline-none focus:ring-2 focus:ring-[#2D6A4F]"
            />
          </div>

          <select
            value={cropFilter}
            onChange={(e) => setCropFilter(e.target.value)}
            aria-label={t.diseases.allCrops}
            className="px-3 py-2.5 text-xs font-medium rounded-md border border-[#DCD5C8] dark:border-[#27362E] bg-[#FFFFFF] dark:bg-[#141E19] text-[#18221D] dark:text-[#EEF2EF] sm:w-56 cursor-pointer"
          >
            <option value="all">{t.diseases.allCrops}</option>
            {cropOptions.map((crop) => (
              <option key={crop.id} value={crop.id}>
                {getCropLocalizedName(crop.id, language)}
              </option>
            ))}
          </select>
        </div>

        <div
          role="tablist"
          aria-label="Disease crop categories"
          className="flex items-center gap-1 p-1 rounded-md border border-[#E2DCD0] dark:border-[#24322B] bg-[#F4F0E8] dark:bg-[#131C18] overflow-x-auto max-w-full"
        >
          {CATEGORIES.map((cat) => {
            const active = categoryFilter === cat;
            return (
              <button
                key={cat}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setCategoryFilter(cat)}
                className={`px-3.5 py-2 text-xs font-medium rounded transition-colors whitespace-nowrap cursor-pointer ${
                  active
                    ? 'bg-[#1B4332] text-[#FAF8F4] dark:bg-[#2D6A4F]'
                    : 'text-[#3C4B43] dark:text-[#B9C6BE] hover:text-[#14281E] dark:hover:text-[#F3F7F4]'
                }`}
              >
                {cat === 'all' ? t.diseases.allCategories : getCategoryLocalizedName(cat, language)}
              </button>
            );
          })}
        </div>
      </div>

      {/* Master-Detail Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left Scrollable Master List */}
        <div className="lg:col-span-4 rounded-lg border border-[#E2DCD0] dark:border-[#24322B] bg-[#FFFFFF] dark:bg-[#141E19] overflow-hidden">
          {filteredDiseases.length === 0 ? (
            <p className="p-6 text-xs text-[#647169] dark:text-[#96A69C]">{t.diseases.noResults}</p>
          ) : (
            <ul className="divide-y divide-[#ECE7DC] dark:divide-[#223029] max-h-[680px] overflow-y-auto">
              {filteredDiseases.map((disease) => {
                const selected = activeDisease?.id === disease.id;
                return (
                  <li key={disease.id}>
                    <button
                      type="button"
                      onClick={() => handleSelectDisease(disease.id)}
                      aria-current={selected ? 'true' : undefined}
                      className={`w-full px-4 py-3.5 text-left transition-colors cursor-pointer ${
                        selected
                          ? 'bg-[#EDF3EF] dark:bg-[#1C2C24]'
                          : 'hover:bg-[#FAF8F4] dark:hover:bg-[#18241E]'
                      }`}
                    >
                      <p className="text-xs text-[#647169] dark:text-[#96A69C]">
                        {getCropLocalizedName(disease.crop_id, language)} ·{' '}
                        {getCategoryLocalizedName(disease.crop_category, language)} ·{' '}
                        {disease.pathogen_type}
                      </p>
                      <p className="text-sm font-semibold text-[#14281E] dark:text-[#F3F7F4] mt-0.5">
                        {getDiseaseLocalizedName(disease.disease_name, language, disease.localized_names)}
                      </p>
                    </button>
                  </li>
                );
              })}
            </ul>
          )}
        </div>

        {/* Right Detail Panel */}
        <article
          ref={detailRef}
          className="lg:col-span-8 p-6 sm:p-7 rounded-lg border border-[#E2DCD0] dark:border-[#24322B] bg-[#FFFFFF] dark:bg-[#141E19]"
        >
          {!activeDisease ? (
            <p className="text-sm text-[#647169] dark:text-[#96A69C]">
              Select a disease entry to inspect verified symptoms and preventive practices.
            </p>
          ) : (
            <div className="space-y-6">
              {/* Header */}
              <div className="pb-5 border-b border-[#ECE7DC] dark:border-[#223029] flex flex-col sm:flex-row sm:items-start justify-between gap-4">
                <div>
                  <p className="text-xs text-[#2D6A4F] dark:text-[#74C69D] font-medium">
                    {getCropLocalizedName(activeDisease.crop_id, language)} ·{' '}
                    {getCategoryLocalizedName(activeDisease.crop_category, language)} ·{' '}
                    {activeDisease.pathogen_type}
                  </p>
                  <h2 className="text-2xl font-semibold text-[#14281E] dark:text-[#F3F7F4] mt-1">
                    {getDiseaseLocalizedName(
                      activeDisease.disease_name,
                      language,
                      activeDisease.localized_names
                    )}
                  </h2>
                  <p className="text-xs text-[#647169] dark:text-[#96A69C] mt-1 italic">
                    {activeDisease.pathogen_name}
                  </p>
                </div>

                {relatedCrop && (
                  <button
                    type="button"
                    onClick={() => onOpenCrop(relatedCrop.id)}
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-md border border-[#DCD5C8] dark:border-[#283830] bg-[#FAF8F4] dark:bg-[#111915] hover:bg-[#EFEAE0] dark:hover:bg-[#1C2A24] text-xs font-medium text-[#1B4332] dark:text-[#74C69D] self-start shrink-0 cursor-pointer"
                  >
                    <Sprout className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>
                      {t.diseases.openCropGuide}: {getCropLocalizedName(relatedCrop.id, language)}
                    </span>
                    <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </button>
                )}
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

              {/* Symptoms, Causes, Risk Factors, Spread Conditions */}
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
                    {t.diseases.spreadConditions}
                  </h3>
                  <ul className="list-disc pl-5 space-y-1.5 text-sm text-[#3A4841] dark:text-[#C5D3CA]">
                    {activeDisease.spread_conditions.map((sc, idx) => (
                      <li key={idx}>{sc}</li>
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

                <div>
                  <h3 className="text-sm font-semibold text-[#14281E] dark:text-[#F3F7F4] mb-2">
                    {t.diseases.managementGuidance}
                  </h3>
                  <ul className="list-disc pl-5 space-y-1.5 text-sm text-[#3A4841] dark:text-[#C5D3CA]">
                    {activeDisease.general_management_guidance.map((g, idx) => (
                      <li key={idx}>{g}</li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Expert Verification & Verified Source */}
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
                  {t.diseases.verifiedRefLabel}: {activeDisease.source_reference}
                </p>
              </div>

              {/* Related Disease Suggestions */}
              {relatedDiseases.length > 0 && (
                <div className="pt-5 border-t border-[#ECE7DC] dark:border-[#223029] space-y-3">
                  <h3 className="text-sm font-semibold text-[#14281E] dark:text-[#F3F7F4]">
                    {t.diseases.relatedDiseasesTitle}
                  </h3>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {relatedDiseases.map((rel) => (
                      <button
                        key={rel.id}
                        type="button"
                        onClick={() => handleSelectDisease(rel.id)}
                        className="p-3.5 rounded-md border border-[#E2DCD0] dark:border-[#24322B] bg-[#FAF8F4] dark:bg-[#111915] hover:border-[#2D6A4F] dark:hover:border-[#52B788] text-left transition-colors cursor-pointer"
                      >
                        <p className="text-[11px] text-[#647169] dark:text-[#96A69C]">
                          {getCropLocalizedName(rel.crop_id, language)} · {rel.pathogen_type}
                        </p>
                        <p className="text-xs font-semibold text-[#14281E] dark:text-[#F3F7F4] mt-0.5">
                          {getDiseaseLocalizedName(rel.disease_name, language, rel.localized_names)}
                        </p>
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </div>
          )}
        </article>
      </div>
    </div>
  );
}
