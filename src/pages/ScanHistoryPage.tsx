import { useMemo, useState } from 'react';
import {
  Download,
  Eye,
  MessageSquareText,
  Search,
  Trash2,
  X,
} from 'lucide-react';
import type { CropScan, LanguageCode, ScreeningStatus } from '../../shared/types.ts';
import type { TranslationDictionary } from '../translations/index.ts';
import { getCropLocalizedName } from '../translations/index.ts';
import { formatReadableDate, serializeScansToCsv } from '../utils/analytics.ts';
import { downloadScanPdfReport } from '../utils/pdfReport.ts';
import { ResilientImage } from '../components/ResilientImage.tsx';
import { ScreeningStatusLabel } from '../components/ScreeningStatusLabel.tsx';

interface ScanHistoryPageProps {
  scans: CropScan[];
  storageMode: string;
  language: LanguageCode;
  t: TranslationDictionary;
  initialSelectedScanId?: string | null;
  onClearInitialSelection: () => void;
  onDeleteScan: (id: string) => Promise<void>;
  onAskAssistantWithScan: (scanId: string) => void;
}

const STATUS_FILTERS: ScreeningStatus[] = [
  'No obvious issue detected',
  'Possible disease indicators',
  'Needs further verification',
  'Unable to determine',
];

export function ScanHistoryPage({
  scans,
  storageMode,
  language,
  t,
  initialSelectedScanId,
  onClearInitialSelection,
  onDeleteScan,
  onAskAssistantWithScan,
}: ScanHistoryPageProps) {
  const [search, setSearch] = useState('');
  const [cropFilter, setCropFilter] = useState('all');
  const [statusFilter, setStatusFilter] = useState('all');
  const [selectedId, setSelectedId] = useState<string | null>(initialSelectedScanId ?? null);
  const [deletingId, setDeletingId] = useState<string | null>(null);

  const activeScanId = selectedId ?? initialSelectedScanId ?? null;
  const activeScan = useMemo(
    () => scans.find((s) => s.id === activeScanId) ?? null,
    [scans, activeScanId]
  );

  const filteredScans = useMemo(() => {
    const q = search.trim().toLowerCase();
    return scans.filter((scan) => {
      if (cropFilter !== 'all' && scan.crop_id !== cropFilter) return false;
      if (statusFilter !== 'all' && scan.screening_status !== statusFilter) return false;
      if (!q) return true;
      return (
        scan.id.toLowerCase().includes(q) ||
        scan.crop_type.toLowerCase().includes(q) ||
        scan.possible_condition.toLowerCase().includes(q) ||
        scan.visual_observations.some((obs) => obs.toLowerCase().includes(q))
      );
    });
  }, [scans, search, cropFilter, statusFilter]);

  const handleExportCsv = () => {
    const csv = serializeScansToCsv(filteredScans);
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `krishit-ai-scans-${new Date().toISOString().slice(0, 10)}.csv`;
    link.click();
    URL.revokeObjectURL(url);
  };

  const handleDelete = async (id: string) => {
    setDeletingId(id);
    try {
      await onDeleteScan(id);
      if (activeScanId === id) {
        setSelectedId(null);
        onClearInitialSelection();
      }
    } finally {
      setDeletingId(null);
    }
  };

  const handleCloseDrawer = () => {
    setSelectedId(null);
    onClearInitialSelection();
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-semibold text-[#14281E] dark:text-[#F3F7F4]">
            {t.history.pageTitle}
          </h1>
          <p className="mt-1.5 text-sm text-[#54635B] dark:text-[#A4B3AA]">
            {t.history.pageSubtitle}
          </p>
        </div>

        <button
          type="button"
          onClick={handleExportCsv}
          disabled={filteredScans.length === 0}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-md border border-[#D4CCB9] dark:border-[#2F4138] bg-[#FFFFFF] dark:bg-[#141E19] text-xs font-medium hover:bg-[#F4F0E8] dark:hover:bg-[#1C2A24] disabled:opacity-50 whitespace-nowrap self-start sm:self-auto cursor-pointer"
        >
          <Download className="w-3.5 h-3.5" aria-hidden="true" />
          <span>{t.history.exportCsv}</span>
        </button>
      </div>

      {/* Filters Toolbar */}
      <div className="p-4 rounded-lg border border-[#E2DCD0] dark:border-[#24322B] bg-[#FFFFFF] dark:bg-[#141E19] flex flex-col md:flex-row items-stretch md:items-center gap-3">
        <div className="relative flex-1">
          <Search
            className="w-4 h-4 text-[#6B7870] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
            aria-hidden="true"
          />
          <input
            type="search"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder={t.history.searchPlaceholder}
            aria-label={t.history.searchPlaceholder}
            className="w-full pl-9 pr-3 py-2 text-sm rounded-md border border-[#DCD5C8] dark:border-[#27362E] bg-[#FAF8F4] dark:bg-[#111915] focus:outline-none focus:ring-2 focus:ring-[#2D6A4F]"
          />
        </div>

        <select
          value={cropFilter}
          onChange={(e) => setCropFilter(e.target.value)}
          aria-label={t.history.crop}
          className="px-3 py-2 text-sm rounded-md border border-[#DCD5C8] dark:border-[#27362E] bg-[#FAF8F4] dark:bg-[#111915] cursor-pointer"
        >
          <option value="all">{t.history.allCrops}</option>
          <option value="tomato">{getCropLocalizedName('tomato', language)}</option>
          <option value="potato">{getCropLocalizedName('potato', language)}</option>
          <option value="bell_pepper">{getCropLocalizedName('bell_pepper', language)}</option>
        </select>

        <select
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value)}
          aria-label={t.history.status}
          className="px-3 py-2 text-sm rounded-md border border-[#DCD5C8] dark:border-[#27362E] bg-[#FAF8F4] dark:bg-[#111915] cursor-pointer"
        >
          <option value="all">{t.history.allStatuses}</option>
          {STATUS_FILTERS.map((st) => (
            <option key={st} value={st}>
              {t.statuses[st]}
            </option>
          ))}
        </select>
      </div>

      {/* Persistence Info Line */}
      <p className="text-xs text-[#647169] dark:text-[#96A69C]">
        {t.history.storageLabel}: <span className="font-medium text-[#18221D] dark:text-[#EEF2EF]">{storageMode}</span> ·{' '}
        <span className="font-mono-tabular">{filteredScans.length}</span> /{' '}
        <span className="font-mono-tabular">{scans.length}</span> records shown
      </p>

      {/* Table */}
      <section className="rounded-lg border border-[#E2DCD0] dark:border-[#24322B] bg-[#FFFFFF] dark:bg-[#141E19] overflow-hidden">
        {filteredScans.length === 0 ? (
          <div className="py-16 px-6 text-center">
            <p className="text-base font-medium text-[#18221D] dark:text-[#EEF2EF]">
              {t.history.emptyTitle}
            </p>
            <p className="mt-1 text-xs text-[#647169] dark:text-[#96A69C]">
              {t.history.emptyBody}
            </p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-[#ECE7DC] dark:border-[#223029] text-xs text-[#647169] dark:text-[#96A69C] bg-[#FAF8F4] dark:bg-[#111A16]">
                  <th className="py-3 px-4 font-medium">{t.history.scanId}</th>
                  <th className="py-3 px-4 font-medium">{t.history.dateTime}</th>
                  <th className="py-3 px-4 font-medium">{t.history.crop}</th>
                  <th className="py-3 px-4 font-medium">{t.history.result}</th>
                  <th className="py-3 px-4 font-medium">{t.history.status}</th>
                  <th className="py-3 px-4 font-medium text-right">{t.history.actions}</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#ECE7DC] dark:divide-[#223029] text-sm">
                {filteredScans.map((scan) => (
                  <tr
                    key={scan.id}
                    className="hover:bg-[#F7F4EE] dark:hover:bg-[#192620] transition-colors"
                  >
                    <td className="py-3 px-4">
                      <div className="flex items-center gap-3">
                        <div className="w-11 h-9 rounded overflow-hidden border border-[#E2DCD0] dark:border-[#24322B] shrink-0 bg-[#FAF8F4]">
                          <ResilientImage
                            src={scan.image_url}
                            alt={`${scan.crop_type} thumbnail`}
                            className="w-full h-full object-cover"
                          />
                        </div>
                        <div>
                          <p className="font-mono-tabular text-xs font-medium text-[#14281E] dark:text-[#F3F7F4]">
                            {scan.id}
                          </p>
                          <p className="text-[11px] text-[#7A6F63] dark:text-[#9BA8A0]">
                            {scan.is_demo ? t.dashboard.demoTag : t.dashboard.liveTag}
                          </p>
                        </div>
                      </div>
                    </td>
                    <td className="py-3 px-4 font-mono-tabular text-xs text-[#5E6B63] dark:text-[#96A69C] whitespace-nowrap">
                      {formatReadableDate(scan.created_at)}
                    </td>
                    <td className="py-3 px-4 whitespace-nowrap">
                      {getCropLocalizedName(scan.crop_id, language)}
                    </td>
                    <td className="py-3 px-4 max-w-xs truncate text-[#3A4841] dark:text-[#C5D3CA]">
                      {scan.possible_condition}
                    </td>
                    <td className="py-3 px-4">
                      <ScreeningStatusLabel status={scan.screening_status} t={t} />
                    </td>
                    <td className="py-3 px-4 text-right whitespace-nowrap">
                      <div className="inline-flex items-center gap-1.5">
                        <button
                          type="button"
                          onClick={() => setSelectedId(scan.id)}
                          aria-label={`${t.history.openDetails} ${scan.id}`}
                          className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded border border-[#D4CCB9] dark:border-[#2F4138] text-xs font-medium hover:bg-[#EFEAE0] dark:hover:bg-[#1C2A24] cursor-pointer"
                        >
                          <Eye className="w-3.5 h-3.5" aria-hidden="true" />
                          <span>{t.history.openDetails}</span>
                        </button>
                        <button
                          type="button"
                          disabled={deletingId === scan.id}
                          onClick={() => void handleDelete(scan.id)}
                          aria-label={`${t.history.deleteScan} ${scan.id}`}
                          className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded border border-[#E2C9BF] dark:border-[#4F2D27] text-xs font-medium text-[#8B3A2B] dark:text-[#E59889] hover:bg-[#FBF2EE] dark:hover:bg-[#2A1C1A] disabled:opacity-50 cursor-pointer"
                        >
                          <Trash2 className="w-3.5 h-3.5" aria-hidden="true" />
                          <span>{t.history.deleteScan}</span>
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>

      {/* Scan Detail Modal / Drawer */}
      {activeScan && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`Scan details ${activeScan.id}`}
          className="fixed inset-0 z-50 flex justify-end"
        >
          <div
            className="fixed inset-0 bg-black/45"
            onClick={handleCloseDrawer}
            aria-hidden="true"
          />
          <div className="relative z-10 w-full max-w-xl bg-[#FAF8F4] dark:bg-[#131C18] border-l border-[#E2DCD0] dark:border-[#24322B] h-full overflow-y-auto p-6 space-y-6">
            <div className="flex items-start justify-between gap-4 pb-4 border-b border-[#E2DCD0] dark:border-[#24322B]">
              <div>
                <p className="font-mono-tabular text-xs text-[#647169] dark:text-[#96A69C]">
                  {activeScan.id} · {formatReadableDate(activeScan.created_at)}
                </p>
                <h2 className="text-xl font-semibold text-[#14281E] dark:text-[#F3F7F4] mt-1">
                  {activeScan.possible_condition}
                </h2>
              </div>
              <button
                type="button"
                onClick={handleCloseDrawer}
                aria-label="Close scan details"
                className="p-2 rounded-md hover:bg-[#EAE4D8] dark:hover:bg-[#1D2B24] cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="rounded-md overflow-hidden border border-[#E2DCD0] dark:border-[#24322B] aspect-[4/3] bg-[#FFFFFF] dark:bg-[#0E1512]">
              <ResilientImage
                src={activeScan.image_url}
                alt={`Scan ${activeScan.id}`}
                className="w-full h-full object-contain"
              />
            </div>

            <div className="grid grid-cols-2 gap-4 text-xs border-y border-[#E2DCD0] dark:border-[#24322B] py-4">
              <div>
                <span className="text-[#647169] dark:text-[#96A69C] block">{t.history.crop}</span>
                <span className="font-medium text-sm">
                  {getCropLocalizedName(activeScan.crop_id, language)}
                </span>
              </div>
              <div>
                <span className="text-[#647169] dark:text-[#96A69C] block">{t.history.status}</span>
                <div className="mt-0.5">
                  <ScreeningStatusLabel status={activeScan.screening_status} t={t} />
                </div>
              </div>
              <div>
                <span className="text-[#647169] dark:text-[#96A69C] block">
                  {t.scan.confidenceCategory}
                </span>
                <span className="font-medium text-sm">
                  {t.confidence[activeScan.confidence_level]}
                </span>
              </div>
              <div>
                <span className="text-[#647169] dark:text-[#96A69C] block">
                  {t.scan.imageQuality}
                </span>
                <span className="font-medium text-sm">{activeScan.image_quality}</span>
              </div>
            </div>

            <div>
              <h3 className="text-sm font-semibold mb-2">{t.scan.visualObservations}</h3>
              <ul className="list-disc pl-5 space-y-1.5 text-sm text-[#3A4841] dark:text-[#C5D3CA]">
                {activeScan.visual_observations.map((obs, idx) => (
                  <li key={idx}>{obs}</li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="text-sm font-semibold mb-2">{t.scan.recommendedNextSteps}</h3>
              <ol className="list-decimal pl-5 space-y-1.5 text-sm text-[#3A4841] dark:text-[#C5D3CA]">
                {activeScan.recommended_next_steps.map((step, idx) => (
                  <li key={idx}>{step}</li>
                ))}
              </ol>
            </div>

            <div>
              <h3 className="text-xs font-semibold text-[#5C5346] dark:text-[#C4BAAB] mb-1.5">
                {t.scan.screeningLimitations}
              </h3>
              <ul className="list-disc pl-5 space-y-1 text-xs text-[#5E6B63] dark:text-[#96A69C]">
                {activeScan.limitations.map((lim, idx) => (
                  <li key={idx}>{lim}</li>
                ))}
              </ul>
            </div>

            <div className="flex flex-wrap gap-2.5 pt-2">
              <button
                type="button"
                onClick={() => {
                  onAskAssistantWithScan(activeScan.id);
                  handleCloseDrawer();
                }}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-md bg-[#1B4332] dark:bg-[#2D6A4F] text-[#FAF8F4] text-xs font-medium cursor-pointer"
              >
                <MessageSquareText className="w-3.5 h-3.5" aria-hidden="true" />
                <span>{t.scan.askAssistantAboutScan}</span>
              </button>
              <button
                type="button"
                onClick={() => void downloadScanPdfReport(activeScan)}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-md border border-[#D4CCB9] dark:border-[#2F4138] text-xs font-medium hover:bg-[#EFEAE0] dark:hover:bg-[#1C2A24] cursor-pointer"
              >
                <Download className="w-3.5 h-3.5" aria-hidden="true" />
                <span>{t.scan.downloadPdfReport}</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
