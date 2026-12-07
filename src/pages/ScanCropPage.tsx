import { useRef, useState } from 'react';
import {
  AlertTriangle,
  Download,
  FileImage,
  Loader2,
  MessageSquareText,
  RefreshCw,
  ScanLine,
  ShieldAlert,
  ThumbsDown,
  ThumbsUp,
  Trash2,
  Upload,
} from 'lucide-react';
import type { CropScan, LanguageCode, ScanSupportedCropId } from '../../shared/types.ts';
import type { TranslationDictionary } from '../translations/index.ts';
import { getCropLocalizedName } from '../translations/index.ts';
import { krishitApi } from '../services/api.ts';
import {
  loadImageUrlAsPayload,
  processAndCompressLeafImage,
  type ProcessedImagePayload,
} from '../utils/imageProcessor.ts';
import { downloadScanPdfReport } from '../utils/pdfReport.ts';
import { ResilientImage } from '../components/ResilientImage.tsx';
import { ScreeningStatusLabel } from '../components/ScreeningStatusLabel.tsx';

const SAMPLE_LEAF_URL = '/src/assets/images/sample_leaf_scan_1796659693296.jpg';

const CROP_OPTIONS: ScanSupportedCropId[] = ['tomato', 'potato', 'bell_pepper'];

interface ScanCropPageProps {
  language: LanguageCode;
  t: TranslationDictionary;
  onScanCreated: (scan: CropScan) => void;
  onAskAssistantWithScan: (scanId: string) => void;
}

export function ScanCropPage({
  language,
  t,
  onScanCreated,
  onAskAssistantWithScan,
}: ScanCropPageProps) {
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  const [selectedCrop, setSelectedCrop] = useState<ScanSupportedCropId>('tomato');
  const [imagePayload, setImagePayload] = useState<ProcessedImagePayload | null>(null);
  const [dragActive, setDragActive] = useState(false);
  const [uploadProgress, setUploadProgress] = useState<number>(0);
  const [analyzing, setAnalyzing] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [latestScan, setLatestScan] = useState<CropScan | null>(null);

  // Feedback form state
  const [feedbackHelpful, setFeedbackHelpful] = useState<boolean>(true);
  const [feedbackText, setFeedbackText] = useState('');
  const [feedbackSaving, setFeedbackSaving] = useState(false);
  const [feedbackSaved, setFeedbackSaved] = useState(false);

  const handleFileSelected = async (file: File | undefined) => {
    if (!file) return;
    setErrorMessage(null);
    setUploadProgress(25);
    try {
      const processed = await processAndCompressLeafImage(file);
      setUploadProgress(100);
      setImagePayload(processed);
    } catch (err) {
      setUploadProgress(0);
      setErrorMessage(err instanceof Error ? err.message : 'Unable to process image.');
    }
  };

  const handleLoadSample = async () => {
    setErrorMessage(null);
    setUploadProgress(35);
    try {
      const sample = await loadImageUrlAsPayload(SAMPLE_LEAF_URL, 'sample-tomato-leaf.jpg');
      setSelectedCrop('tomato');
      setImagePayload(sample);
      setUploadProgress(100);
    } catch (err) {
      setUploadProgress(0);
      setErrorMessage(err instanceof Error ? err.message : 'Unable to load sample image.');
    }
  };

  const handleClearImage = () => {
    setImagePayload(null);
    setUploadProgress(0);
    setErrorMessage(null);
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  const handleRunScreening = async () => {
    if (!imagePayload) {
      setErrorMessage('Please upload a crop leaf photograph before starting screening.');
      return;
    }

    setAnalyzing(true);
    setErrorMessage(null);
    setFeedbackSaved(false);
    setFeedbackText('');

    try {
      const response = await krishitApi.submitScan({
        imageBase64: imagePayload.dataUrl,
        mimeType: imagePayload.mimeType,
        cropId: selectedCrop,
        language,
      });
      setLatestScan(response.scan);
      onScanCreated(response.scan);
    } catch (err) {
      setErrorMessage(
        err instanceof Error
          ? err.message
          : 'Failed to analyze the image. Please check server configuration and try again.'
      );
    } finally {
      setAnalyzing(false);
    }
  };

  const handleFeedbackSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!latestScan || !feedbackText.trim()) return;
    setFeedbackSaving(true);
    try {
      await krishitApi.submitFeedback({
        scan_id: latestScan.id,
        helpful: feedbackHelpful,
        user_feedback: feedbackText.trim(),
      });
      setFeedbackSaved(true);
      setFeedbackText('');
    } catch (err) {
      setErrorMessage(err instanceof Error ? err.message : 'Could not save feedback.');
    } finally {
      setFeedbackSaving(false);
    }
  };

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div>
        <h1 className="text-2xl sm:text-3xl font-semibold text-[#14281E] dark:text-[#F3F7F4]">
          {t.scan.pageTitle}
        </h1>
        <p className="mt-1.5 text-sm text-[#54635B] dark:text-[#A4B3AA] max-w-2xl">
          {t.scan.pageSubtitle}
        </p>
      </div>

      {/* Scientific Honesty Banner */}
      <div className="p-4 rounded-lg border border-[#E2DCD0] dark:border-[#24322B] bg-[#F4F0E8] dark:bg-[#151F1B] flex items-start gap-3">
        <ShieldAlert className="w-4 h-4 text-[#9A6316] dark:text-[#E2B25E] shrink-0 mt-0.5" aria-hidden="true" />
        <div className="text-xs leading-relaxed text-[#425048] dark:text-[#B9C6BE]">
          <span className="font-semibold text-[#18221D] dark:text-[#EEF2EF]">
            {t.scan.scientificDisclaimerTitle}:
          </span>{' '}
          {t.scan.scientificDisclaimerBody}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left Column: Upload & Crop Selector */}
        <div className="lg:col-span-5 space-y-4">
          {/* Step 1: Upload */}
          <section className="p-5 rounded-lg border border-[#E2DCD0] dark:border-[#24322B] bg-[#FFFFFF] dark:bg-[#141E19] space-y-3.5">
            <h2 className="text-base font-semibold text-[#14281E] dark:text-[#F3F7F4]">
              {t.scan.step1Title}
            </h2>

            <input
              ref={fileInputRef}
              type="file"
              accept="image/jpeg,image/jpg,image/png,image/webp"
              className="sr-only"
              aria-label={t.scan.browseFiles}
              onChange={(e) => void handleFileSelected(e.target.files?.[0])}
            />

            {!imagePayload ? (
              <div
                onDragOver={(e) => {
                  e.preventDefault();
                  setDragActive(true);
                }}
                onDragLeave={() => setDragActive(false)}
                onDrop={(e) => {
                  e.preventDefault();
                  setDragActive(false);
                  void handleFileSelected(e.dataTransfer.files?.[0]);
                }}
                className={`rounded-md border border-dashed p-6 text-center transition-colors ${
                  dragActive
                    ? 'border-[#1B4332] bg-[#EDF3EF] dark:border-[#74C69D] dark:bg-[#1A2922]'
                    : 'border-[#CFC7B8] dark:border-[#31443A] bg-[#FAF8F4] dark:bg-[#111915]'
                }`}
              >
                <Upload className="w-7 h-7 mx-auto text-[#2D6A4F] dark:text-[#74C69D] mb-3" aria-hidden="true" />
                <p className="text-sm font-medium text-[#18221D] dark:text-[#EEF2EF]">
                  {t.scan.dropzoneTitle}
                </p>
                <p className="text-xs text-[#647169] dark:text-[#96A69C] mt-1.5">
                  {t.scan.dropzoneHint}
                </p>

                <div className="mt-5 flex flex-wrap items-center justify-center gap-2.5">
                  <button
                    type="button"
                    onClick={() => fileInputRef.current?.click()}
                    className="px-4 py-2 rounded-md bg-[#1B4332] hover:bg-[#143326] dark:bg-[#2D6A4F] dark:hover:bg-[#388060] text-[#FAF8F4] text-xs font-medium transition-colors whitespace-nowrap cursor-pointer"
                  >
                    {t.scan.browseFiles}
                  </button>
                  <button
                    type="button"
                    onClick={() => void handleLoadSample()}
                    className="px-3.5 py-2 rounded-md border border-[#D4CCB9] dark:border-[#2F4138] hover:bg-[#EFEAE0] dark:hover:bg-[#1B2A23] text-xs font-medium text-[#2A3A32] dark:text-[#D1DDD5] transition-colors whitespace-nowrap cursor-pointer"
                  >
                    {t.scan.loadSampleBtn}
                  </button>
                </div>
              </div>
            ) : (
              <div className="space-y-2.5">
                <div className="relative rounded-md overflow-hidden border border-[#E2DCD0] dark:border-[#24322B] bg-[#FAF8F4] dark:bg-[#111915] h-52">
                  <ResilientImage
                    src={imagePayload.dataUrl}
                    alt="Uploaded crop leaf preview"
                    className="w-full h-full object-contain"
                  />
                </div>

                <div className="flex items-center justify-between text-xs text-[#5E6B63] dark:text-[#96A69C] font-mono-tabular">
                  <span className="truncate max-w-[200px]">{imagePayload.fileName}</span>
                  <span>
                    {imagePayload.width}×{imagePayload.height} ·{' '}
                    {Math.max(1, Math.round(imagePayload.compressedSizeBytes / 1024))} KB
                  </span>
                </div>

                {uploadProgress > 0 && (
                  <div className="w-full h-1.5 bg-[#E7E2D8] dark:bg-[#223029] rounded-full overflow-hidden">
                    <div
                      className="h-full bg-[#2D6A4F] dark:bg-[#74C69D] transition-all"
                      style={{ width: `${uploadProgress}%` }}
                    />
                  </div>
                )}

                <div className="flex items-center gap-2 pt-0.5">
                  <button
                    type="button"
                    onClick={() => fileInputRef.current?.click()}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md border border-[#D4CCB9] dark:border-[#2F4138] text-xs font-medium hover:bg-[#F4F0E8] dark:hover:bg-[#1C2A24] cursor-pointer"
                  >
                    <RefreshCw className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>{t.scan.replaceImage}</span>
                  </button>
                  <button
                    type="button"
                    onClick={handleClearImage}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md border border-[#D4CCB9] dark:border-[#2F4138] text-xs font-medium text-[#8B3A2B] dark:text-[#E59889] hover:bg-[#F9EFEA] dark:hover:bg-[#2A1C1A] cursor-pointer"
                  >
                    <Trash2 className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>{t.scan.removeImage}</span>
                  </button>
                </div>
              </div>
            )}
          </section>

          {/* Step 2: Select Crop */}
          <section className="p-5 rounded-lg border border-[#E2DCD0] dark:border-[#24322B] bg-[#FFFFFF] dark:bg-[#141E19] space-y-3.5">
            <div>
              <h2 className="text-base font-semibold text-[#14281E] dark:text-[#F3F7F4]">
                {t.scan.step2Title}
              </h2>
              <p className="text-xs text-[#647169] dark:text-[#96A69C] mt-0.5">
                {t.scan.selectCropLabel}
              </p>
            </div>

            <div className="grid grid-cols-3 gap-2.5" role="radiogroup" aria-label={t.scan.selectCropLabel}>
              {CROP_OPTIONS.map((cropId) => {
                const selected = selectedCrop === cropId;
                return (
                  <button
                    key={cropId}
                    type="button"
                    role="radio"
                    aria-checked={selected}
                    onClick={() => setSelectedCrop(cropId)}
                    className={`px-3 py-2.5 rounded-md border text-xs font-medium transition-colors cursor-pointer whitespace-nowrap ${
                      selected
                        ? 'border-[#1B4332] bg-[#1B4332] text-[#FAF8F4] dark:border-[#74C69D] dark:bg-[#2D6A4F]'
                        : 'border-[#DCD5C8] dark:border-[#283830] bg-[#FAF8F4] dark:bg-[#111915] text-[#2A3A32] dark:text-[#C5D3CA] hover:bg-[#EFEAE0] dark:hover:bg-[#1B2A23]'
                    }`}
                  >
                    {getCropLocalizedName(cropId, language)}
                  </button>
                );
              })}
            </div>

            <p className="text-xs text-[#6B7870] dark:text-[#8E9E94]">
              {t.scan.extensibleNote}
            </p>

            {errorMessage && (
              <div
                role="alert"
                className="p-3.5 rounded-md border border-[#D8B4A6] dark:border-[#5C342B] bg-[#FBF2EE] dark:bg-[#241614] text-xs text-[#7D2E1D] dark:text-[#F0ADA0] flex items-start gap-2.5"
              >
                <AlertTriangle className="w-4 h-4 shrink-0 mt-0.5" aria-hidden="true" />
                <span>{errorMessage}</span>
              </div>
            )}

            <button
              type="button"
              disabled={!imagePayload || analyzing}
              onClick={() => void handleRunScreening()}
              className="w-full py-3 px-4 rounded-md bg-[#1B4332] hover:bg-[#143326] disabled:opacity-50 disabled:cursor-not-allowed dark:bg-[#2D6A4F] dark:hover:bg-[#388060] text-[#FAF8F4] text-sm font-medium transition-colors flex items-center justify-center gap-2 cursor-pointer"
            >
              {analyzing ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" aria-hidden="true" />
                  <span>{t.scan.analyzingText}</span>
                </>
              ) : (
                <>
                  <ScanLine className="w-4 h-4" aria-hidden="true" />
                  <span>{t.scan.analyzeButton}</span>
                </>
              )}
            </button>
          </section>
        </div>

        {/* Right Column: Structured Screening Result */}
        <section className="lg:col-span-7 p-6 sm:p-7 rounded-lg border border-[#E2DCD0] dark:border-[#24322B] bg-[#FFFFFF] dark:bg-[#141E19]">
          <h2 className="text-base font-semibold text-[#14281E] dark:text-[#F3F7F4] mb-4">
            {t.scan.step3Title}
          </h2>

          {!latestScan ? (
            <div className="py-16 text-center max-w-md mx-auto">
              <FileImage className="w-9 h-9 mx-auto text-[#8A978F] mb-3" aria-hidden="true" />
              <p className="text-base font-medium text-[#18221D] dark:text-[#EEF2EF]">
                {t.scan.emptyResultTitle}
              </p>
              <p className="mt-2 text-xs text-[#647169] dark:text-[#96A69C] leading-relaxed">
                {t.scan.emptyResultBody}
              </p>
            </div>
          ) : (
            <div className="space-y-6">
              {/* Header summary */}
              <div className="grid grid-cols-1 sm:grid-cols-12 gap-5 pb-5 border-b border-[#ECE7DC] dark:border-[#223029]">
                <div className="sm:col-span-4 rounded-md overflow-hidden border border-[#E2DCD0] dark:border-[#24322B] aspect-[4/3] bg-[#FAF8F4] dark:bg-[#111915]">
                  <ResilientImage
                    src={latestScan.image_url}
                    alt={`Screened ${latestScan.crop_type} leaf`}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="sm:col-span-8 space-y-2.5">
                  <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-[#647169] dark:text-[#96A69C]">
                    <span className="font-mono-tabular">{latestScan.id}</span>
                    <ScreeningStatusLabel status={latestScan.screening_status} t={t} />
                  </div>
                  <h3 className="text-xl font-semibold text-[#14281E] dark:text-[#F3F7F4] font-editorial">
                    {latestScan.possible_condition}
                  </h3>
                  <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-[#54635B] dark:text-[#A4B3AA]">
                    <span>
                      {t.history.crop}:{' '}
                      <strong className="text-[#18221D] dark:text-[#EEF2EF]">
                        {getCropLocalizedName(latestScan.crop_id, language)}
                      </strong>
                    </span>
                    <span aria-hidden="true">·</span>
                    <span>
                      {t.scan.confidenceCategory}:{' '}
                      <strong className="text-[#18221D] dark:text-[#EEF2EF]">
                        {t.confidence[latestScan.confidence_level]}
                      </strong>
                    </span>
                    <span aria-hidden="true">·</span>
                    <span>
                      {t.scan.imageQuality}:{' '}
                      <strong className="text-[#18221D] dark:text-[#EEF2EF]">
                        {latestScan.image_quality}
                      </strong>
                    </span>
                  </div>

                  {!latestScan.is_valid_plant_leaf && (
                    <p className="text-xs text-[#8B3A2B] dark:text-[#F0ADA0] pt-1">
                      {t.scan.nonLeafNotice}
                    </p>
                  )}

                  <div className="flex flex-wrap gap-2 pt-2">
                    <button
                      type="button"
                      onClick={() => onAskAssistantWithScan(latestScan.id)}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md border border-[#D4CCB9] dark:border-[#2F4138] text-xs font-medium hover:bg-[#F4F0E8] dark:hover:bg-[#1C2A24] cursor-pointer"
                    >
                      <MessageSquareText className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>{t.scan.askAssistantAboutScan}</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => void downloadScanPdfReport(latestScan)}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md border border-[#D4CCB9] dark:border-[#2F4138] text-xs font-medium hover:bg-[#F4F0E8] dark:hover:bg-[#1C2A24] cursor-pointer"
                    >
                      <Download className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>{t.scan.downloadPdfReport}</span>
                    </button>
                  </div>
                </div>
              </div>

              {/* Visual Observations */}
              <div>
                <h4 className="text-sm font-semibold text-[#14281E] dark:text-[#F3F7F4] mb-2">
                  {t.scan.visualObservations}
                </h4>
                <ul className="space-y-1.5 text-sm text-[#3A4841] dark:text-[#C5D3CA] list-disc pl-5">
                  {latestScan.visual_observations.map((obs, idx) => (
                    <li key={idx}>{obs}</li>
                  ))}
                </ul>
              </div>

              {/* Possible Symptoms */}
              {latestScan.possible_symptoms.length > 0 && (
                <div>
                  <h4 className="text-sm font-semibold text-[#14281E] dark:text-[#F3F7F4] mb-2">
                    {t.scan.possibleSymptoms}
                  </h4>
                  <ul className="space-y-1.5 text-sm text-[#3A4841] dark:text-[#C5D3CA] list-disc pl-5">
                    {latestScan.possible_symptoms.map((sym, idx) => (
                      <li key={idx}>{sym}</li>
                    ))}
                  </ul>
                </div>
              )}

              {/* Differential uncertainty */}
              {latestScan.differential_notes && (
                <div className="p-3.5 rounded-md bg-[#FAF8F4] dark:bg-[#111915] border border-[#E7E2D8] dark:border-[#223029]">
                  <h4 className="text-xs font-semibold text-[#14281E] dark:text-[#F3F7F4] mb-1">
                    {t.scan.differentialNotes}
                  </h4>
                  <p className="text-xs text-[#4A5951] dark:text-[#B5C4BA] leading-relaxed">
                    {latestScan.differential_notes}
                  </p>
                </div>
              )}

              {/* Recommended Next Steps */}
              <div>
                <h4 className="text-sm font-semibold text-[#14281E] dark:text-[#F3F7F4] mb-2">
                  {t.scan.recommendedNextSteps}
                </h4>
                <ol className="space-y-1.5 text-sm text-[#3A4841] dark:text-[#C5D3CA] list-decimal pl-5">
                  {latestScan.recommended_next_steps.map((step, idx) => (
                    <li key={idx}>{step}</li>
                  ))}
                </ol>
              </div>

              {/* Limitations & Expert Verification */}
              <div className="pt-4 border-t border-[#ECE7DC] dark:border-[#223029] space-y-2">
                <h4 className="text-xs font-semibold text-[#5C5346] dark:text-[#C4BAAB]">
                  {t.scan.screeningLimitations}
                </h4>
                <ul className="space-y-1 text-xs text-[#5E6B63] dark:text-[#96A69C] list-disc pl-5">
                  {latestScan.limitations.map((lim, idx) => (
                    <li key={idx}>{lim}</li>
                  ))}
                  <li>{t.scan.expertVerificationNote}</li>
                </ul>
              </div>

              {/* Farmer / Field Feedback */}
              <form
                onSubmit={(e) => void handleFeedbackSubmit(e)}
                className="pt-4 border-t border-[#ECE7DC] dark:border-[#223029] space-y-3"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="text-xs font-semibold text-[#18221D] dark:text-[#EEF2EF]">
                    {t.scan.feedbackTitle}
                  </span>
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => setFeedbackHelpful(true)}
                      aria-pressed={feedbackHelpful}
                      className={`inline-flex items-center gap-1 px-2.5 py-1 rounded text-xs border cursor-pointer ${
                        feedbackHelpful
                          ? 'border-[#1B4332] bg-[#1B4332] text-[#FAF8F4] dark:bg-[#2D6A4F]'
                          : 'border-[#DCD5C8] dark:border-[#283830] text-[#5E6B63]'
                      }`}
                    >
                      <ThumbsUp className="w-3 h-3" aria-hidden="true" />
                      <span>Helpful</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => setFeedbackHelpful(false)}
                      aria-pressed={!feedbackHelpful}
                      className={`inline-flex items-center gap-1 px-2.5 py-1 rounded text-xs border cursor-pointer ${
                        !feedbackHelpful
                          ? 'border-[#5C5346] bg-[#5C5346] text-[#FAF8F4]'
                          : 'border-[#DCD5C8] dark:border-[#283830] text-[#5E6B63]'
                      }`}
                    >
                      <ThumbsDown className="w-3 h-3" aria-hidden="true" />
                      <span>Unclear</span>
                    </button>
                  </div>
                </div>
                <div className="flex gap-2">
                  <input
                    type="text"
                    value={feedbackText}
                    onChange={(e) => setFeedbackText(e.target.value)}
                    placeholder={t.scan.feedbackPlaceholder}
                    className="flex-1 px-3 py-2 text-xs rounded-md border border-[#DCD5C8] dark:border-[#27362E] bg-[#FAF8F4] dark:bg-[#111915] focus:outline-none focus:ring-2 focus:ring-[#2D6A4F]"
                  />
                  <button
                    type="submit"
                    disabled={feedbackSaving || !feedbackText.trim()}
                    className="px-3.5 py-2 rounded-md bg-[#1B4332] dark:bg-[#2D6A4F] text-[#FAF8F4] text-xs font-medium disabled:opacity-50 whitespace-nowrap cursor-pointer"
                  >
                    {t.scan.feedbackSubmit}
                  </button>
                </div>
                {feedbackSaved && (
                  <p className="text-xs text-[#2D6A4F] dark:text-[#74C69D]">{t.scan.feedbackSaved}</p>
                )}
              </form>
            </div>
          )}
        </section>
      </div>
    </div>
  );
}
