import { useEffect, useMemo, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  Bug,
  Calendar,
  CloudSun,
  Droplets,
  Info,
  Leaf,
  Search,
  Sprout,
  Sun,
  Thermometer,
  Wheat,
} from 'lucide-react';
import type { CropCategory, CropId, CropInfo, DiseaseClass, LanguageCode } from '../../shared/types.ts';
import type { TranslationDictionary } from '../translations/index.ts';
import {
  getCategoryLocalizedName,
  getCropLocalizedName,
  getDiseaseLocalizedName,
} from '../translations/index.ts';
import { CropVisualBanner } from '../components/CropVisualBanner.tsx';

const CATEGORIES: Array<'all' | CropCategory> = [
  'all',
  'Cereals',
  'Pulses',
  'Vegetables',
  'Fruits',
  'Cash Crops',
];

interface CropLibraryPageProps {
  crops: CropInfo[];
  diseases: DiseaseClass[];
  language: LanguageCode;
  t: TranslationDictionary;
  initialCropId?: string | null;
  onClearInitialCrop?: () => void;
  onOpenDisease: (diseaseId: string) => void;
}

export function CropLibraryPage({
  crops,
  diseases,
  language,
  t,
  initialCropId,
  onClearInitialCrop,
  onOpenDisease,
}: CropLibraryPageProps) {
  const [search, setSearch] = useState('');
  const [categoryFilter, setCategoryFilter] = useState<'all' | CropCategory>('all');
  const [selectedCropId, setSelectedCropId] = useState<CropId | null>(
    (initialCropId as CropId) || null
  );

  useEffect(() => {
    if (initialCropId && crops.some((c) => c.id === initialCropId)) {
      setSelectedCropId(initialCropId as CropId);
    }
  }, [initialCropId, crops]);

  const filteredCrops = useMemo(() => {
    const q = search.trim().toLowerCase();
    return crops.filter((crop) => {
      if (categoryFilter !== 'all' && crop.category !== categoryFilter) return false;
      if (!q) return true;
      return (
        crop.crop_name.toLowerCase().includes(q) ||
        crop.scientific_name.toLowerCase().includes(q) ||
        crop.category.toLowerCase().includes(q) ||
        crop.growing_season.toLowerCase().includes(q) ||
        crop.description.toLowerCase().includes(q) ||
        (crop.localized_names?.gu.toLowerCase().includes(q) ?? false) ||
        (crop.localized_names?.hi.toLowerCase().includes(q) ?? false) ||
        crop.common_pests.some((p) => p.toLowerCase().includes(q)) ||
        crop.visible_symptoms.some((s) => s.toLowerCase().includes(q))
      );
    });
  }, [crops, search, categoryFilter]);

  const activeCrop = useMemo(
    () => (selectedCropId ? crops.find((c) => c.id === selectedCropId) ?? null : null),
    [crops, selectedCropId]
  );

  const relatedDiseases = useMemo(() => {
    if (!activeCrop) return [];
    return diseases.filter(
      (d) => d.crop_id === activeCrop.id || activeCrop.related_disease_ids.includes(d.id)
    );
  }, [activeCrop, diseases]);

  const relatedCrops = useMemo(() => {
    if (!activeCrop) return [];
    return crops
      .filter((c) => c.category === activeCrop.category && c.id !== activeCrop.id)
      .slice(0, 4);
  }, [activeCrop, crops]);

  const diseaseCountByCrop = useMemo(() => {
    const counts = new Map<string, number>();
    for (const d of diseases) {
      if (d.pathogen_type === 'Healthy Baseline') continue;
      counts.set(d.crop_id, (counts.get(d.crop_id) ?? 0) + 1);
    }
    return counts;
  }, [diseases]);

  if (crops.length === 0) {
    return (
      <div className="py-12 text-center text-sm text-[#647169] dark:text-[#96A69C]">
        Loading crop agronomy library...
      </div>
    );
  }

  // ==================== CROP DETAIL VIEW ====================
  if (activeCrop) {
    const localizedSummary =
      language === 'gu'
        ? activeCrop.localized_summary?.gu
        : language === 'hi'
          ? activeCrop.localized_summary?.hi
          : undefined;

    return (
      <div className="space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <button
            type="button"
            onClick={() => {
              setSelectedCropId(null);
              onClearInitialCrop?.();
            }}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md border border-[#DCD5C8] dark:border-[#283830] bg-[#FFFFFF] dark:bg-[#141E19] text-xs font-medium text-[#1B4332] dark:text-[#74C69D] hover:bg-[#F4F0E8] dark:hover:bg-[#1C2A24] cursor-pointer"
          >
            <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
            <span>{t.crops.backToLibrary}</span>
          </button>

          <p className="text-xs text-[#647169] dark:text-[#96A69C]">
            {getCategoryLocalizedName(activeCrop.category, language)} · {activeCrop.scientific_name}
          </p>
        </div>

        {/* Hero Overview */}
        <section className="grid grid-cols-1 lg:grid-cols-12 items-stretch rounded-lg border border-[#E2DCD0] dark:border-[#24322B] bg-[#FFFFFF] dark:bg-[#141E19] overflow-hidden">
          <div className="lg:col-span-5 relative min-h-[240px] bg-[#EAE4D8] dark:bg-[#1A2620]">
            <CropVisualBanner
              crop={activeCrop}
              size="detail"
              className="lg:absolute lg:inset-0"
            />
          </div>
          <div className="lg:col-span-7 p-6 sm:p-8 flex flex-col justify-between gap-6">
            <div>
              <p className="text-xs text-[#2D6A4F] dark:text-[#74C69D] font-medium">
                {getCategoryLocalizedName(activeCrop.category, language)} ·{' '}
                <span className="italic text-[#647169] dark:text-[#96A69C]">
                  {activeCrop.scientific_name}
                </span>
              </p>
              <h1 className="text-2xl sm:text-3xl font-semibold text-[#14281E] dark:text-[#F3F7F4] mt-1">
                {getCropLocalizedName(activeCrop.id, language)}
                {language !== 'en' && (
                  <span className="ml-2 text-base font-normal text-[#647169] dark:text-[#96A69C]">
                    ({activeCrop.crop_name})
                  </span>
                )}
              </h1>

              {localizedSummary && (
                <div className="mt-3 p-3.5 rounded-md border border-[#E2DCD0] dark:border-[#24322B] bg-[#FAF8F4] dark:bg-[#111915] text-sm text-[#1E3328] dark:text-[#DCE7E0] leading-relaxed">
                  {localizedSummary}
                </div>
              )}

              <p className="mt-3 text-sm text-[#3A4841] dark:text-[#C5D3CA] leading-relaxed">
                {activeCrop.description}
              </p>
            </div>

            {/* Key Agronomic Snapshot */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4 border-t border-[#ECE7DC] dark:border-[#223029]">
              <div className="flex items-start gap-2.5">
                <Calendar className="w-4 h-4 text-[#2D6A4F] dark:text-[#74C69D] shrink-0 mt-0.5" aria-hidden="true" />
                <div>
                  <p className="text-xs font-semibold text-[#18221D] dark:text-[#EEF2EF]">
                    {t.crops.growingSeason}
                  </p>
                  <p className="text-xs text-[#54635B] dark:text-[#A4B3AA] mt-0.5">
                    {activeCrop.growing_season}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-2.5">
                <Thermometer className="w-4 h-4 text-[#2D6A4F] dark:text-[#74C69D] shrink-0 mt-0.5" aria-hidden="true" />
                <div>
                  <p className="text-xs font-semibold text-[#18221D] dark:text-[#EEF2EF]">Temperature</p>
                  <p className="text-xs text-[#54635B] dark:text-[#A4B3AA] mt-0.5">
                    {activeCrop.growing_conditions.temperature_c}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-2.5">
                <Sun className="w-4 h-4 text-[#C9972C] shrink-0 mt-0.5" aria-hidden="true" />
                <div>
                  <p className="text-xs font-semibold text-[#18221D] dark:text-[#EEF2EF]">Sunlight</p>
                  <p className="text-xs text-[#54635B] dark:text-[#A4B3AA] mt-0.5">
                    {activeCrop.growing_conditions.sunlight}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-2.5">
                <Droplets className="w-4 h-4 text-[#2D6A4F] dark:text-[#74C69D] shrink-0 mt-0.5" aria-hidden="true" />
                <div>
                  <p className="text-xs font-semibold text-[#18221D] dark:text-[#EEF2EF]">Humidity & Rainfall</p>
                  <p className="text-xs text-[#54635B] dark:text-[#A4B3AA] mt-0.5">
                    {activeCrop.growing_conditions.humidity}
                    {activeCrop.growing_conditions.rainfall ? ` · ${activeCrop.growing_conditions.rainfall}` : ''}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-2.5 sm:col-span-2">
                <Leaf className="w-4 h-4 text-[#2D6A4F] dark:text-[#74C69D] shrink-0 mt-0.5" aria-hidden="true" />
                <div>
                  <p className="text-xs font-semibold text-[#18221D] dark:text-[#EEF2EF]">Plant Spacing</p>
                  <p className="text-xs text-[#54635B] dark:text-[#A4B3AA] mt-0.5">
                    {activeCrop.growing_conditions.spacing}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Soil, Climate, Watering & Suitable Conditions */}
        <section className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="p-6 rounded-lg border border-[#E2DCD0] dark:border-[#24322B] bg-[#FFFFFF] dark:bg-[#141E19] space-y-5">
            <div>
              <h2 className="text-base font-semibold text-[#14281E] dark:text-[#F3F7F4] mb-3">
                {t.crops.soilInfo}
              </h2>
              <dl className="space-y-2.5 text-sm">
                <div className="flex flex-col sm:flex-row sm:gap-3">
                  <dt className="text-xs font-semibold text-[#5E6B63] dark:text-[#96A69C] sm:w-32 shrink-0">
                    Soil Type
                  </dt>
                  <dd className="text-[#3A4841] dark:text-[#C5D3CA]">{activeCrop.soil_information.type}</dd>
                </div>
                <div className="flex flex-col sm:flex-row sm:gap-3">
                  <dt className="text-xs font-semibold text-[#5E6B63] dark:text-[#96A69C] sm:w-32 shrink-0">
                    Ideal pH Range
                  </dt>
                  <dd className="font-mono-tabular text-[#3A4841] dark:text-[#C5D3CA]">
                    {activeCrop.soil_information.ph_range}
                  </dd>
                </div>
                <div className="flex flex-col sm:flex-row sm:gap-3">
                  <dt className="text-xs font-semibold text-[#5E6B63] dark:text-[#96A69C] sm:w-32 shrink-0">
                    Drainage
                  </dt>
                  <dd className="text-[#3A4841] dark:text-[#C5D3CA]">{activeCrop.soil_information.drainage}</dd>
                </div>
                <div className="flex flex-col sm:flex-row sm:gap-3">
                  <dt className="text-xs font-semibold text-[#5E6B63] dark:text-[#96A69C] sm:w-32 shrink-0">
                    Organic Matter
                  </dt>
                  <dd className="text-[#3A4841] dark:text-[#C5D3CA]">
                    {activeCrop.soil_information.organic_matter}
                  </dd>
                </div>
              </dl>
            </div>

            <div className="pt-4 border-t border-[#ECE7DC] dark:border-[#223029]">
              <h2 className="text-base font-semibold text-[#14281E] dark:text-[#F3F7F4] mb-2 inline-flex items-center gap-2">
                <CloudSun className="w-4 h-4 text-[#2D6A4F] dark:text-[#74C69D]" aria-hidden="true" />
                <span>{t.crops.climateRequirements}</span>
              </h2>
              <p className="text-sm text-[#3A4841] dark:text-[#C5D3CA] leading-relaxed">
                {activeCrop.climate_requirements}
              </p>
            </div>

            <div className="pt-4 border-t border-[#ECE7DC] dark:border-[#223029]">
              <h2 className="text-base font-semibold text-[#14281E] dark:text-[#F3F7F4] mb-2">
                {t.crops.watering}
              </h2>
              <ul className="list-disc pl-5 space-y-1.5 text-sm text-[#3A4841] dark:text-[#C5D3CA]">
                {activeCrop.watering_considerations.map((item, idx) => (
                  <li key={idx}>{item}</li>
                ))}
              </ul>
            </div>
          </div>

          <div className="p-6 rounded-lg border border-[#E2DCD0] dark:border-[#24322B] bg-[#FFFFFF] dark:bg-[#141E19] space-y-5">
            <div>
              <h2 className="text-base font-semibold text-[#14281E] dark:text-[#F3F7F4] mb-2 inline-flex items-center gap-2">
                <Bug className="w-4 h-4 text-[#2D6A4F] dark:text-[#74C69D]" aria-hidden="true" />
                <span>{t.crops.commonPests}</span>
              </h2>
              <ul className="list-disc pl-5 space-y-1.5 text-sm text-[#3A4841] dark:text-[#C5D3CA]">
                {activeCrop.common_pests.map((pest, idx) => (
                  <li key={idx}>{pest}</li>
                ))}
              </ul>
            </div>

            <div className="pt-4 border-t border-[#ECE7DC] dark:border-[#223029]">
              <h2 className="text-base font-semibold text-[#14281E] dark:text-[#F3F7F4] mb-2">
                {t.crops.visibleSymptoms}
              </h2>
              <ul className="list-disc pl-5 space-y-1.5 text-sm text-[#3A4841] dark:text-[#C5D3CA]">
                {activeCrop.visible_symptoms.map((sym, idx) => (
                  <li key={idx}>{sym}</li>
                ))}
              </ul>
            </div>

            <div className="pt-4 border-t border-[#ECE7DC] dark:border-[#223029]">
              <h2 className="text-base font-semibold text-[#14281E] dark:text-[#F3F7F4] mb-2">
                {t.crops.preventiveCare}
              </h2>
              <ul className="list-disc pl-5 space-y-1.5 text-sm text-[#3A4841] dark:text-[#C5D3CA]">
                {activeCrop.preventive_care.map((item, idx) => (
                  <li key={idx}>{item}</li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        {/* Harvesting, Suitable Farming Conditions, Seasonal Notes & Sources */}
        <section className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="p-6 rounded-lg border border-[#E2DCD0] dark:border-[#24322B] bg-[#FFFFFF] dark:bg-[#141E19]">
            <h2 className="text-base font-semibold text-[#14281E] dark:text-[#F3F7F4] mb-2 inline-flex items-center gap-2">
              <Wheat className="w-4 h-4 text-[#C9972C]" aria-hidden="true" />
              <span>{t.crops.harvestingInfo}</span>
            </h2>
            <p className="text-sm text-[#3A4841] dark:text-[#C5D3CA] leading-relaxed">
              {activeCrop.harvesting_information}
            </p>
          </div>

          <div className="p-6 rounded-lg border border-[#E2DCD0] dark:border-[#24322B] bg-[#FFFFFF] dark:bg-[#141E19]">
            <h2 className="text-base font-semibold text-[#14281E] dark:text-[#F3F7F4] mb-2 inline-flex items-center gap-2">
              <Sprout className="w-4 h-4 text-[#2D6A4F] dark:text-[#74C69D]" aria-hidden="true" />
              <span>{t.crops.suitableFarming}</span>
            </h2>
            <p className="text-sm text-[#3A4841] dark:text-[#C5D3CA] leading-relaxed">
              {activeCrop.suitable_farming_conditions}
            </p>
            <p className="mt-3 pt-3 border-t border-[#ECE7DC] dark:border-[#223029] text-xs text-[#54635B] dark:text-[#A4B3AA] leading-relaxed">
              <strong className="text-[#18221D] dark:text-[#EEF2EF]">{t.crops.seasonalNotes}:</strong>{' '}
              {activeCrop.seasonal_considerations}
            </p>
          </div>

          <div className="p-6 rounded-lg border border-[#E2DCD0] dark:border-[#24322B] bg-[#FFFFFF] dark:bg-[#141E19]">
            <h2 className="text-base font-semibold text-[#14281E] dark:text-[#F3F7F4] mb-2 inline-flex items-center gap-2">
              <BookOpen className="w-4 h-4 text-[#2D6A4F] dark:text-[#74C69D]" aria-hidden="true" />
              <span>{t.crops.referenceSources}</span>
            </h2>
            <ul className="list-disc pl-5 space-y-1.5 text-xs text-[#4A5951] dark:text-[#B5C4BA] leading-relaxed">
              {activeCrop.reference_sources.map((src, idx) => (
                <li key={idx}>{src}</li>
              ))}
            </ul>
          </div>
        </section>

        {/* Related Diseases */}
        <section className="p-6 rounded-lg border border-[#E2DCD0] dark:border-[#24322B] bg-[#FFFFFF] dark:bg-[#141E19]">
          <h2 className="text-lg font-semibold text-[#14281E] dark:text-[#F3F7F4] mb-4">
            {t.crops.relatedDiseases} ({relatedDiseases.length})
          </h2>
          <div className="divide-y divide-[#ECE7DC] dark:divide-[#223029]">
            {relatedDiseases.map((disease) => (
              <div
                key={disease.id}
                className="py-3.5 first:pt-0 last:pb-0 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
              >
                <div>
                  <p className="text-sm font-semibold text-[#18221D] dark:text-[#EEF2EF]">
                    {getDiseaseLocalizedName(disease.disease_name, language, disease.localized_names)}{' '}
                    <span className="font-normal text-xs text-[#647169] dark:text-[#96A69C]">
                      · {disease.pathogen_type} ({disease.pathogen_name})
                    </span>
                  </p>
                  <p className="text-xs text-[#54635B] dark:text-[#A4B3AA] mt-1">
                    {disease.common_visible_symptoms[0]}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => onOpenDisease(disease.id)}
                  className="inline-flex items-center gap-1.5 text-xs font-medium text-[#1B4332] dark:text-[#74C69D] hover:underline whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <span>{t.crops.viewInDiseaseLibrary}</span>
                  <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                </button>
              </div>
            ))}
          </div>
        </section>

        {/* Related Crops in Same Category */}
        {relatedCrops.length > 0 && (
          <section className="space-y-3">
            <h2 className="text-lg font-semibold text-[#14281E] dark:text-[#F3F7F4]">
              {t.crops.relatedCrops}
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {relatedCrops.map((crop) => (
                <button
                  key={crop.id}
                  type="button"
                  onClick={() => setSelectedCropId(crop.id)}
                  className="text-left rounded-lg border border-[#E2DCD0] dark:border-[#24322B] bg-[#FFFFFF] dark:bg-[#141E19] hover:border-[#2D6A4F] dark:hover:border-[#52B788] overflow-hidden transition-colors cursor-pointer"
                >
                  <div className="h-32 overflow-hidden border-b border-[#ECE7DC] dark:border-[#223029]">
                    <CropVisualBanner crop={crop} size="card" />
                  </div>
                  <div className="p-4">
                    <p className="text-sm font-semibold text-[#14281E] dark:text-[#F3F7F4]">
                      {getCropLocalizedName(crop.id, language)}
                    </p>
                    <p className="text-xs italic text-[#647169] dark:text-[#96A69C] mt-0.5">
                      {crop.scientific_name}
                    </p>
                    <p className="text-xs text-[#2D6A4F] dark:text-[#74C69D] mt-2 inline-flex items-center gap-1 font-medium">
                      <span>{t.crops.viewCropDetails}</span>
                      <ArrowRight className="w-3 h-3" aria-hidden="true" />
                    </p>
                  </div>
                </button>
              ))}
            </div>
          </section>
        )}

        {/* Scientific Honesty Notice */}
        <div className="p-4 rounded-lg border border-[#E2DCD0] dark:border-[#24322B] bg-[#F4F0E8] dark:bg-[#151F1B] flex items-start gap-2.5 text-xs text-[#4A5951] dark:text-[#B5C4BA]">
          <Info className="w-4 h-4 text-[#2D6A4F] dark:text-[#74C69D] shrink-0 mt-0.5" aria-hidden="true" />
          <span>{t.crops.modelDisclaimer}</span>
        </div>
      </div>
    );
  }

  // ==================== CROP LIBRARY DIRECTORY GRID ====================
  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
        <div>
          <h1 className="text-2xl sm:text-3xl font-semibold text-[#14281E] dark:text-[#F3F7F4]">
            {t.crops.pageTitle}
          </h1>
          <p className="mt-1.5 text-sm text-[#54635B] dark:text-[#A4B3AA]">
            {t.crops.pageSubtitle}
          </p>
        </div>
        <p className="text-xs font-mono-tabular text-[#647169] dark:text-[#96A69C] whitespace-nowrap">
          {filteredCrops.length} / {crops.length}
        </p>
      </div>

      {/* Search & Category Filter Bar */}
      <div className="space-y-3">
        <div className="relative max-w-xl">
          <Search
            className="w-4 h-4 text-[#6B7870] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
            aria-hidden="true"
          />
          <input
            type="search"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder={t.crops.searchPlaceholder}
            aria-label={t.crops.searchPlaceholder}
            className="w-full pl-9 pr-3 py-2.5 text-sm rounded-md border border-[#DCD5C8] dark:border-[#27362E] bg-[#FFFFFF] dark:bg-[#141E19] text-[#18221D] dark:text-[#EEF2EF] focus:outline-none focus:ring-2 focus:ring-[#2D6A4F]"
          />
        </div>

        <div
          role="tablist"
          aria-label="Crop categories"
          className="flex items-center gap-1 p-1 rounded-md border border-[#E2DCD0] dark:border-[#24322B] bg-[#F4F0E8] dark:bg-[#131C18] overflow-x-auto max-w-full"
        >
          {CATEGORIES.map((cat) => {
            const active = categoryFilter === cat;
            const count =
              cat === 'all' ? crops.length : crops.filter((c) => c.category === cat).length;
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
                {cat === 'all' ? t.crops.allCategories : getCategoryLocalizedName(cat, language)}{' '}
                <span className="opacity-75 font-mono-tabular">({count})</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Responsive Crop Card Grid */}
      {filteredCrops.length === 0 ? (
        <div className="p-10 rounded-lg border border-[#E2DCD0] dark:border-[#24322B] bg-[#FFFFFF] dark:bg-[#141E19] text-center text-sm text-[#647169] dark:text-[#96A69C]">
          {t.crops.noResults}
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {filteredCrops.map((crop) => {
            const diseaseCount = diseaseCountByCrop.get(crop.id) ?? 0;
            const summaryText =
              language === 'gu'
                ? crop.localized_summary?.gu || crop.description
                : language === 'hi'
                  ? crop.localized_summary?.hi || crop.description
                  : crop.description;

            return (
              <article
                key={crop.id}
                className="rounded-lg border border-[#E2DCD0] dark:border-[#24322B] bg-[#FFFFFF] dark:bg-[#141E19] overflow-hidden flex flex-col hover:border-[#2D6A4F] dark:hover:border-[#52B788] transition-colors"
              >
                <div className="h-44 overflow-hidden border-b border-[#ECE7DC] dark:border-[#223029]">
                  <CropVisualBanner crop={crop} size="card" />
                </div>

                <div className="p-5 flex-1 flex flex-col justify-between gap-4">
                  <div>
                    <p className="text-xs text-[#2D6A4F] dark:text-[#74C69D] font-medium">
                      {getCategoryLocalizedName(crop.category, language)} ·{' '}
                      <span className="font-normal text-[#647169] dark:text-[#96A69C]">
                        {diseaseCount} {diseaseCount === 1 ? 'disease' : 'diseases'}
                      </span>
                    </p>
                    <h2 className="text-lg font-semibold text-[#14281E] dark:text-[#F3F7F4] mt-1">
                      {getCropLocalizedName(crop.id, language)}
                    </h2>
                    <p className="text-xs italic text-[#647169] dark:text-[#96A69C]">
                      {crop.scientific_name}
                    </p>
                    <p className="mt-2.5 text-xs text-[#4A5951] dark:text-[#B5C4BA] leading-relaxed line-clamp-3">
                      {summaryText}
                    </p>
                  </div>

                  <div className="pt-3 border-t border-[#ECE7DC] dark:border-[#223029] flex items-center justify-between gap-2">
                    <span className="text-[11px] text-[#647169] dark:text-[#96A69C] truncate">
                      {crop.growing_season.split(';')[0]}
                    </span>
                    <button
                      type="button"
                      onClick={() => setSelectedCropId(crop.id)}
                      className="inline-flex items-center gap-1 text-xs font-semibold text-[#1B4332] dark:text-[#74C69D] hover:underline whitespace-nowrap shrink-0 cursor-pointer"
                    >
                      <span>{t.crops.viewCropDetails}</span>
                      <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                    </button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      )}

      {/* Scientific Honesty Notice */}
      <div className="p-4 rounded-lg border border-[#E2DCD0] dark:border-[#24322B] bg-[#F4F0E8] dark:bg-[#151F1B] flex items-start gap-2.5 text-xs text-[#4A5951] dark:text-[#B5C4BA]">
        <Info className="w-4 h-4 text-[#2D6A4F] dark:text-[#74C69D] shrink-0 mt-0.5" aria-hidden="true" />
        <span>{t.crops.modelDisclaimer}</span>
      </div>
    </div>
  );
}
