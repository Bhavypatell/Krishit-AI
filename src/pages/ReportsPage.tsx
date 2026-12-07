import { useEffect, useMemo, useState } from 'react';
import { Download, FileSpreadsheet, Printer } from 'lucide-react';
import type { CropScan, LanguageCode, ReportSummary } from '../../shared/types.ts';
import type { TranslationDictionary } from '../translations/index.ts';
import { getCropLocalizedName } from '../translations/index.ts';
import { krishitApi } from '../services/api.ts';
import { formatReadableDate, serializeScansToCsv } from '../utils/analytics.ts';
import { downloadScanPdfReport } from '../utils/pdfReport.ts';
import { ResilientImage } from '../components/ResilientImage.tsx';
import { ScreeningStatusLabel } from '../components/ScreeningStatusLabel.tsx';

interface ReportsPageProps {
  scans: CropScan[];
  language: LanguageCode;
  t: TranslationDictionary;
}

export function ReportsPage({ scans, language, t }: ReportsPageProps) {
  const [summary, setSummary] = useState<ReportSummary | null>(null);
  const [selectedScanId, setSelectedScanId] = useState<string>(scans[0]?.id ?? '');
  const [exportingPdf, setExportingPdf] = useState(false);

  useEffect(() => {
    let active = true;
    krishitApi
      .getReportsSummary()
      .then((data) => {
        if (active) setSummary(data);
      })
      .catch(() => {
        // Fallback smoothly to client scans if needed
      });
    return () => {
      active = false;
    };
  }, [scans.length]);

  useEffect(() => {
    if (!selectedScanId && scans.length > 0) {
      setSelectedScanId(scans[0].id);
    } else if (selectedScanId && !scans.some((s) => s.id === selectedScanId)) {
      setSelectedScanId(scans[0]?.id ?? '');
    }
  }, [scans, selectedScanId]);

  const selectedScan = useMemo(
    () => scans.find((s) => s.id === selectedScanId) ?? scans[0] ?? null,
    [scans, selectedScanId]
  );

  const handleDownloadPdf = async () => {
    if (!selectedScan) return;
    setExportingPdf(true);
    try {
      await downloadScanPdfReport(selectedScan);
    } finally {
      setExportingPdf(false);
    }
  };

  const handleExportCsv = () => {
    const csv = serializeScansToCsv(scans);
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `krishit-ai-summary-${new Date().toISOString().slice(0, 10)}.csv`;
    link.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-semibold text-[#14281E] dark:text-[#F3F7F4]">
            {t.reports.pageTitle}
          </h1>
          <p className="mt-1.5 text-sm text-[#54635B] dark:text-[#A4B3AA]">
            {t.reports.pageSubtitle}
          </p>
        </div>

        <button
          type="button"
          onClick={handleExportCsv}
          disabled={scans.length === 0}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-md border border-[#D4CCB9] dark:border-[#2F4138] bg-[#FFFFFF] dark:bg-[#141E19] text-xs font-medium hover:bg-[#F4F0E8] dark:hover:bg-[#1C2A24] disabled:opacity-50 whitespace-nowrap self-start sm:self-auto cursor-pointer"
        >
          <FileSpreadsheet className="w-3.5 h-3.5" aria-hidden="true" />
          <span>{t.reports.exportCsv}</span>
        </button>
      </div>

      {/* Crop-Wise Statistics Table */}
      <section className="rounded-lg border border-[#E2DCD0] dark:border-[#24322B] bg-[#FFFFFF] dark:bg-[#141E19] overflow-hidden">
        <div className="px-6 py-4 border-b border-[#ECE7DC] dark:border-[#223029] flex flex-wrap items-center justify-between gap-2">
          <h2 className="text-lg font-semibold text-[#14281E] dark:text-[#F3F7F4]">
            {t.reports.cropStatsTitle}
          </h2>
          {summary && (
            <span className="text-xs text-[#647169] dark:text-[#96A69C] font-mono-tabular">
              {summary.total_scans} total · {summary.real_scans_count} live · {summary.demo_scans_count} demo
            </span>
          )}
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-[#ECE7DC] dark:border-[#223029] text-xs text-[#647169] dark:text-[#96A69C] bg-[#FAF8F4] dark:bg-[#111A16]">
                <th className="py-3 px-6 font-medium">{t.history.crop}</th>
                <th className="py-3 px-4 font-medium text-right">Total</th>
                <th className="py-3 px-4 font-medium text-right">{t.statuses['No obvious issue detected']}</th>
                <th className="py-3 px-4 font-medium text-right">{t.statuses['Possible disease indicators']}</th>
                <th className="py-3 px-4 font-medium text-right">{t.statuses['Needs further verification']}</th>
                <th className="py-3 px-6 font-medium text-right">{t.statuses['Unable to determine']}</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#ECE7DC] dark:divide-[#223029] text-sm">
              {(summary?.crop_breakdown ?? []).map((row) => (
                <tr key={row.crop_id}>
                  <td className="py-3 px-6 font-medium">
                    {getCropLocalizedName(row.crop_id, language)}
                  </td>
                  <td className="py-3 px-4 text-right font-mono-tabular font-semibold">{row.total}</td>
                  <td className="py-3 px-4 text-right font-mono-tabular text-[#2D6A4F] dark:text-[#74C69D]">
                    {row.no_obvious_issue}
                  </td>
                  <td className="py-3 px-4 text-right font-mono-tabular text-[#9A6316] dark:text-[#E2B25E]">
                    {row.possible_indicators}
                  </td>
                  <td className="py-3 px-4 text-right font-mono-tabular">{row.needs_verification}</td>
                  <td className="py-3 px-6 text-right font-mono-tabular">{row.unable_to_determine}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* Individual Scan Report Generator */}
      <section className="rounded-lg border border-[#E2DCD0] dark:border-[#24322B] bg-[#FFFFFF] dark:bg-[#141E19] p-6 space-y-6">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-4 border-b border-[#ECE7DC] dark:border-[#223029]">
          <div>
            <h2 className="text-lg font-semibold text-[#14281E] dark:text-[#F3F7F4]">
              {t.reports.individualReportTitle}
            </h2>
            <p className="text-xs text-[#647169] dark:text-[#96A69C] mt-0.5">
              {t.reports.selectScanLabel}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <select
              value={selectedScan?.id ?? ''}
              onChange={(e) => setSelectedScanId(e.target.value)}
              aria-label={t.reports.selectScanLabel}
              className="px-3 py-2 text-xs rounded-md border border-[#DCD5C8] dark:border-[#283830] bg-[#FAF8F4] dark:bg-[#111915] cursor-pointer"
            >
              {scans.map((s) => (
                <option key={s.id} value={s.id}>
                  {s.id} · {getCropLocalizedName(s.crop_id, language)}
                </option>
              ))}
            </select>

            <button
              type="button"
              disabled={!selectedScan || exportingPdf}
              onClick={() => void handleDownloadPdf()}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-md bg-[#1B4332] hover:bg-[#143326] dark:bg-[#2D6A4F] text-[#FAF8F4] text-xs font-medium disabled:opacity-50 whitespace-nowrap cursor-pointer"
            >
              <Download className="w-3.5 h-3.5" aria-hidden="true" />
              <span>{t.reports.downloadPdf}</span>
            </button>

            <button
              type="button"
              disabled={!selectedScan}
              onClick={() => window.print()}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-md border border-[#D4CCB9] dark:border-[#2F4138] text-xs font-medium hover:bg-[#F4F0E8] dark:hover:bg-[#1C2A24] disabled:opacity-50 whitespace-nowrap cursor-pointer"
            >
              <Printer className="w-3.5 h-3.5" aria-hidden="true" />
              <span>{t.reports.printReport}</span>
            </button>
          </div>
        </div>

        {!selectedScan ? (
          <p className="text-sm text-[#647169] py-8 text-center">{t.reports.noScansAvailable}</p>
        ) : (
          <div className="p-6 rounded-md border border-[#E2DCD0] dark:border-[#24322B] bg-[#FAF8F4] dark:bg-[#111915] space-y-5">
            <div className="flex flex-wrap items-baseline justify-between gap-2 pb-4 border-b border-[#E2DCD0] dark:border-[#24322B]">
              <div>
                <p className="font-editorial text-lg font-semibold text-[#1B4332] dark:text-[#74C69D]">
                  Krishit AI — Crop Screening Report
                </p>
                <p className="text-xs text-[#647169] dark:text-[#96A69C] mt-0.5 font-mono-tabular">
                  {selectedScan.id} · {formatReadableDate(selectedScan.created_at)}
                </p>
              </div>
              <ScreeningStatusLabel status={selectedScan.screening_status} t={t} />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-12 gap-5">
              <div className="sm:col-span-4 rounded overflow-hidden border border-[#E2DCD0] dark:border-[#24322B] aspect-[4/3] bg-[#FFFFFF] dark:bg-[#0E1512]">
                <ResilientImage
                  src={selectedScan.image_url}
                  alt={`Report leaf specimen ${selectedScan.id}`}
                  className="w-full h-full object-contain"
                />
              </div>
              <div className="sm:col-span-8 space-y-2">
                <p className="text-xs text-[#647169] dark:text-[#96A69C]">
                  {t.history.crop}: <strong className="text-[#18221D] dark:text-[#EEF2EF]">{selectedScan.crop_type}</strong> ·{' '}
                  {t.scan.confidenceCategory}: <strong className="text-[#18221D] dark:text-[#EEF2EF]">{selectedScan.confidence_level}</strong>
                </p>
                <h3 className="text-xl font-semibold font-editorial text-[#14281E] dark:text-[#F3F7F4]">
                  {selectedScan.possible_condition}
                </h3>
                <div className="pt-2">
                  <p className="text-xs font-semibold text-[#18221D] dark:text-[#EEF2EF] mb-1">
                    {t.scan.visualObservations}
                  </p>
                  <ul className="list-disc pl-5 space-y-1 text-xs text-[#3A4841] dark:text-[#C5D3CA]">
                    {selectedScan.visual_observations.map((obs, idx) => (
                      <li key={idx}>{obs}</li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-5 pt-4 border-t border-[#E2DCD0] dark:border-[#24322B]">
              <div>
                <p className="text-xs font-semibold text-[#18221D] dark:text-[#EEF2EF] mb-1.5">
                  {t.scan.recommendedNextSteps}
                </p>
                <ol className="list-decimal pl-5 space-y-1 text-xs text-[#3A4841] dark:text-[#C5D3CA]">
                  {selectedScan.recommended_next_steps.map((step, idx) => (
                    <li key={idx}>{step}</li>
                  ))}
                </ol>
              </div>
              <div>
                <p className="text-xs font-semibold text-[#5C5346] dark:text-[#C4BAAB] mb-1.5">
                  {t.scan.screeningLimitations}
                </p>
                <ul className="list-disc pl-5 space-y-1 text-xs text-[#5E6B63] dark:text-[#96A69C]">
                  {selectedScan.limitations.map((lim, idx) => (
                    <li key={idx}>{lim}</li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        )}
      </section>
    </div>
  );
}
