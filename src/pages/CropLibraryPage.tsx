import { useEffect, useMemo, useState } from 'react';
import { ArrowRight, Droplets, Leaf, Sun, Thermometer } from 'lucide-react';
import type { CropId, CropInfo, DiseaseClass, LanguageCode } from '../../shared/types.ts';
import type { TranslationDictionary } from '../translations/index.ts';
import { getCropLocalizedName, getDiseaseLocalizedName } from '../translations/index.ts';
import { ResilientImage } from '../components/ResilientImage.tsx';

interface CropLibraryPageProps {
  crops: CropInfo[];
  diseases: DiseaseClass[];
  language: LanguageCode;
  t: TranslationDictionary;
  initialCropId?: string | null;
  onOpenDisease: (diseaseId: string) => void;
}

export function CropLibraryPage({
  crops,
  diseases,
  language,
  t,
  initialCropId,
  onOpenDisease,
}: CropLibraryPageProps) {
  const [selectedCropId, setSelectedCropId] = useState<CropId>(
    (initialCropId as CropId) || 'tomato'
  );

  useEffect(() => {
    if (initialCropId && crops.some((c) => c.id === initialCropId)) {
      setSelectedCropId(initialCropId as CropId);
    }
  }, [initialCropId, crops]);

  const activeCrop = useMemo(
    () => crops.find((c) => c.id === selectedCropId) ?? crops[0],
    [crops, selectedCropId]
  );

  const relatedDiseases = useMemo(
    () =>
      activeCrop
        ? diseases.filter((d) => activeCrop.related_disease_ids.includes(d.id))
        : [],
    [activeCrop, diseases]
  );

  if (!activeCrop) {
    return (
      <div className="py-12 text-center text-sm text-[#647169]">
        Loading crop agronomy library...
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl sm:text-3xl font-semibold text-[#14281E] dark:text-[#F3F7F4]">
          {t.crops.pageTitle}
        </h1>
        <p className="mt-1.5 text-sm text-[#54635B] dark:text-[#A4B3AA]">
          {t.crops.pageSubtitle}
        </p>
      </div>

      {/* Crop Selector Tabs */}
      <div
        role="tablist"
        aria-label="Crop guides"
        className="inline-flex items-center gap-1 p-1 rounded-md border border-[#E2DCD0] dark:border-[#24322B] bg-[#F4F0E8] dark:bg-[#131C18]"
      >
        {crops.map((crop) => {
          const active = crop.id === activeCrop.id;
          return (
            <button
              key={crop.id}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => setSelectedCropId(crop.id)}
              className={`px-4 py-2 text-xs font-medium rounded transition-colors whitespace-nowrap cursor-pointer ${
                active
                  ? 'bg-[#1B4332] text-[#FAF8F4] dark:bg-[#2D6A4F]'
                  : 'text-[#3C4B43] dark:text-[#B9C6BE] hover:text-[#14281E] dark:hover:text-[#F3F7F4]'
              }`}
            >
              {getCropLocalizedName(crop.id, language)}
            </button>
          );
        })}
      </div>

      {/* Crop Editorial Overview */}
      <section className="grid grid-cols-1 lg:grid-cols-12 items-stretch rounded-lg border border-[#E2DCD0] dark:border-[#24322B] bg-[#FFFFFF] dark:bg-[#141E19] overflow-hidden">
        <div className="lg:col-span-5 relative min-h-[240px] bg-[#EAE4D8] dark:bg-[#1A2620]">
          <ResilientImage
            src={activeCrop.image_url}
            alt={`${activeCrop.crop_name} botanical reference photograph`}
            className="w-full h-full object-cover lg:absolute lg:inset-0"
          />
        </div>
        <div className="lg:col-span-7 p-6 sm:p-8 flex flex-col justify-between gap-6">
          <div>
            <p className="text-xs italic text-[#647169] dark:text-[#96A69C]">
              {activeCrop.scientific_name}
            </p>
            <h2 className="text-2xl sm:text-3xl font-semibold text-[#14281E] dark:text-[#F3F7F4] mt-1">
              {getCropLocalizedName(activeCrop.id, language)}
            </h2>
            <p className="mt-3 text-sm text-[#3A4841] dark:text-[#C5D3CA] leading-relaxed">
              {activeCrop.description}
            </p>
          </div>

          {/* Growing Conditions Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4 border-t border-[#ECE7DC] dark:border-[#223029]">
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
                <p className="text-xs font-semibold text-[#18221D] dark:text-[#EEF2EF]">Humidity</p>
                <p className="text-xs text-[#54635B] dark:text-[#A4B3AA] mt-0.5">
                  {activeCrop.growing_conditions.humidity}
                </p>
              </div>
            </div>
            <div className="flex items-start gap-2.5">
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

      {/* Agronomy Details Split */}
      <section className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="p-6 rounded-lg border border-[#E2DCD0] dark:border-[#24322B] bg-[#FFFFFF] dark:bg-[#141E19] space-y-5">
          <div>
            <h3 className="text-base font-semibold text-[#14281E] dark:text-[#F3F7F4] mb-2">
              {t.crops.watering}
            </h3>
            <ul className="list-disc pl-5 space-y-1.5 text-sm text-[#3A4841] dark:text-[#C5D3CA]">
              {activeCrop.watering_considerations.map((item, idx) => (
                <li key={idx}>{item}</li>
              ))}
            </ul>
          </div>

          <div className="pt-4 border-t border-[#ECE7DC] dark:border-[#223029]">
            <h3 className="text-base font-semibold text-[#14281E] dark:text-[#F3F7F4] mb-3">
              {t.crops.soilInfo}
            </h3>
            <dl className="space-y-2 text-sm">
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
        </div>

        <div className="p-6 rounded-lg border border-[#E2DCD0] dark:border-[#24322B] bg-[#FFFFFF] dark:bg-[#141E19] space-y-5">
          <div>
            <h3 className="text-base font-semibold text-[#14281E] dark:text-[#F3F7F4] mb-2">
              {t.crops.preventiveCare}
            </h3>
            <ul className="list-disc pl-5 space-y-1.5 text-sm text-[#3A4841] dark:text-[#C5D3CA]">
              {activeCrop.preventive_care.map((item, idx) => (
                <li key={idx}>{item}</li>
              ))}
            </ul>
          </div>

          <div className="pt-4 border-t border-[#ECE7DC] dark:border-[#223029]">
            <h3 className="text-base font-semibold text-[#14281E] dark:text-[#F3F7F4] mb-2">
              {t.crops.seasonalNotes}
            </h3>
            <p className="text-sm text-[#3A4841] dark:text-[#C5D3CA] leading-relaxed">
              {activeCrop.seasonal_considerations}
            </p>
          </div>
        </div>
      </section>

      {/* Related Disease Library Entries */}
      <section className="p-6 rounded-lg border border-[#E2DCD0] dark:border-[#24322B] bg-[#FFFFFF] dark:bg-[#141E19]">
        <h3 className="text-lg font-semibold text-[#14281E] dark:text-[#F3F7F4] mb-4">
          {t.crops.relatedDiseases} ({relatedDiseases.length})
        </h3>
        <div className="divide-y divide-[#ECE7DC] dark:divide-[#223029]">
          {relatedDiseases.map((disease) => (
            <div
              key={disease.id}
              className="py-3.5 first:pt-0 last:pb-0 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
            >
              <div>
                <p className="text-sm font-semibold text-[#18221D] dark:text-[#EEF2EF]">
                  {getDiseaseLocalizedName(disease.disease_name, language)}{' '}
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
    </div>
  );
}
