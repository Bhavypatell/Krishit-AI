import { useMemo } from 'react';
import {
  ArrowRight,
  BarChart3,
  Info,
  MessageSquareText,
  ScanLine,
} from 'lucide-react';
import {
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import type { CropScan, LanguageCode } from '../../shared/types.ts';
import type { NavSection, TranslationDictionary } from '../translations/index.ts';
import { getCropLocalizedName } from '../translations/index.ts';
import { computeDashboardMetrics, formatReadableDate } from '../utils/analytics.ts';
import { ResilientImage } from '../components/ResilientImage.tsx';
import { ScreeningStatusLabel } from '../components/ScreeningStatusLabel.tsx';
import { DashboardWeatherWidget } from '../components/weather/DashboardWeatherWidget.tsx';

const HERO_IMAGE_URL = '/src/assets/images/hero_farmland_1796659691535.jpg';

const STATUS_COLORS: Record<string, string> = {
  'No obvious issue detected': '#2D6A4F',
  'Possible disease indicators': '#C9972C',
  'Needs further verification': '#7A6F63',
  'Unable to determine': '#99A39D',
};

interface DashboardPageProps {
  scans: CropScan[];
  loading: boolean;
  language: LanguageCode;
  theme: 'light' | 'dark';
  t: TranslationDictionary;
  onNavigate: (section: NavSection) => void;
  onInspectScan: (scanId: string) => void;
}

export function DashboardPage({
  scans,
  loading,
  language,
  theme,
  t,
  onNavigate,
  onInspectScan,
}: DashboardPageProps) {
  const metrics = useMemo(() => computeDashboardMetrics(scans), [scans]);

  const axisColor = theme === 'dark' ? '#96A69C' : '#5E6B63';
  const gridColor = theme === 'dark' ? '#24322B' : '#E7E2D8';
  const tooltipStyle = {
    backgroundColor: theme === 'dark' ? '#151F1B' : '#FFFFFF',
    border: `1px solid ${theme === 'dark' ? '#283830' : '#DCD5C8'}`,
    borderRadius: '6px',
    fontSize: '12px',
    color: theme === 'dark' ? '#EEF2EF' : '#18221D',
  };

  const recentRecommendations = useMemo(() => {
    const items: Array<{ scanId: string; crop: string; step: string; isDemo: boolean }> = [];
    for (const scan of scans.slice(0, 4)) {
      const firstStep = scan.recommended_next_steps[0];
      if (firstStep) {
        items.push({
          scanId: scan.id,
          crop: getCropLocalizedName(scan.crop_id, language),
          step: firstStep,
          isDemo: scan.is_demo,
        });
      }
    }
    return items;
  }, [scans, language]);

  const pieData = useMemo(
    () =>
      metrics.statusDistribution
        .filter((item) => item.count > 0)
        .map((item) => ({
          name: t.statuses[item.status],
          rawStatus: item.status,
          value: item.count,
        })),
    [metrics.statusDistribution, t.statuses]
  );

  const cropChartData = useMemo(
    () =>
      metrics.cropDistribution.map((c) => ({
        name: getCropLocalizedName(c.cropId, language),
        healthy: c.healthy,
        flagged: c.flagged,
        total: c.total,
      })),
    [metrics.cropDistribution, language]
  );

  return (
    <div className="space-y-8">
      {/* Editorial Hero Split */}
      <section className="grid grid-cols-1 lg:grid-cols-12 items-stretch rounded-lg border border-[#E2DCD0] dark:border-[#24322B] bg-[#FFFFFF] dark:bg-[#141E19] overflow-hidden">
        <div className="lg:col-span-7 p-6 sm:p-8 lg:p-10 flex flex-col justify-between gap-6">
          <div>
            <p className="text-xs font-medium text-[#2D6A4F] dark:text-[#74C69D] mb-2">
              Krishit AI · {t.brandTagline}
            </p>
            <h1 className="text-3xl sm:text-4xl font-semibold tracking-tight text-[#14281E] dark:text-[#F3F7F4] leading-tight">
              {t.dashboard.welcomeTitle}
            </h1>
            <p className="mt-3 text-sm sm:text-base text-[#4A5951] dark:text-[#B5C4BA] max-w-xl leading-relaxed">
              {t.dashboard.welcomeSubtitle}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={() => onNavigate('scan')}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-md bg-[#1B4332] hover:bg-[#143326] dark:bg-[#2D6A4F] dark:hover:bg-[#388060] text-[#FAF8F4] text-sm font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <ScanLine className="w-4 h-4" aria-hidden="true" />
              <span>{t.dashboard.startNewScan}</span>
            </button>
            <button
              type="button"
              onClick={() => onNavigate('assistant')}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-md border border-[#D4CCB9] dark:border-[#2D3E35] bg-transparent hover:bg-[#F4F0E8] dark:hover:bg-[#1C2A24] text-[#1D2D25] dark:text-[#DFEAE3] text-sm font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <MessageSquareText className="w-4 h-4" aria-hidden="true" />
              <span>{t.dashboard.openAssistant}</span>
            </button>
          </div>
        </div>

        <div className="lg:col-span-5 relative min-h-[220px] lg:min-h-full bg-[#EAE4D8] dark:bg-[#192620]">
          <ResilientImage
            src={HERO_IMAGE_URL}
            alt="Cultivated green tomato and vegetable crop rows in morning field light"
            className="w-full h-full object-cover lg:absolute lg:inset-0"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/55 via-black/15 to-transparent pointer-events-none" />
          <div className="absolute bottom-4 left-5 right-5 text-xs text-[#F7F5F0]">
            <p className="font-medium">{t.dashboard.cropHealthOverview}</p>
            <p className="opacity-85 mt-0.5 tabular-nums">
              {t.dashboard.countsSummary
                .replace('{live}', String(metrics.liveCount))
                .replace('{demo}', String(metrics.demoCount))}
            </p>
          </div>
        </div>
      </section>

      {/* Honest Demo Data Notice */}
      {metrics.demoCount > 0 && (
        <div
          role="note"
          className="flex items-start gap-3 px-4 py-3.5 rounded-md border border-[#E2DCD0] dark:border-[#24322B] bg-[#F4F0E8] dark:bg-[#151F1B] text-xs text-[#44524A] dark:text-[#B5C4BA]"
        >
          <Info className="w-4 h-4 text-[#9A6316] dark:text-[#E2B25E] shrink-0 mt-0.5" aria-hidden="true" />
          <div>
            <span className="font-semibold text-[#18221D] dark:text-[#EEF2EF]">
              {t.dashboard.demoNoticeTitle}:
            </span>{' '}
            {t.dashboard.demoNoticeBody}
          </div>
        </div>
      )}

      {/* 4-Column KPI Strip */}
      <section aria-label="Crop health summary metrics" className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="p-5 rounded-lg border border-[#E2DCD0] dark:border-[#24322B] bg-[#FFFFFF] dark:bg-[#141E19]">
          <p className="text-xs font-medium text-[#5E6B63] dark:text-[#96A69C]">
            {t.dashboard.kpiTotalScans}
          </p>
          <p className="mt-2 text-3xl font-semibold font-mono-tabular text-[#14281E] dark:text-[#F3F7F4]">
            {loading ? '—' : metrics.totalScans}
          </p>
          <p className="mt-1.5 text-xs text-[#6B7870] dark:text-[#8E9E94] tabular-nums">
            {t.dashboard.countsSummary
              .replace('{live}', String(metrics.liveCount))
              .replace('{demo}', String(metrics.demoCount))}
          </p>
        </div>

        <div className="p-5 rounded-lg border border-[#E2DCD0] dark:border-[#24322B] bg-[#FFFFFF] dark:bg-[#141E19]">
          <p className="text-xs font-medium text-[#5E6B63] dark:text-[#96A69C]">
            {t.dashboard.kpiHealthyResults}
          </p>
          <p className="mt-2 text-3xl font-semibold font-mono-tabular text-[#2D6A4F] dark:text-[#74C69D]">
            {loading ? '—' : metrics.healthyCount}
          </p>
          <p className="mt-1.5 text-xs text-[#6B7870] dark:text-[#8E9E94] tabular-nums">
            {metrics.totalScans > 0
              ? `${Math.round((metrics.healthyCount / metrics.totalScans) * 100)}%`
              : '0%'}{' '}
            {t.dashboard.kpiOfRecords}
          </p>
        </div>

        <div className="p-5 rounded-lg border border-[#E2DCD0] dark:border-[#24322B] bg-[#FFFFFF] dark:bg-[#141E19]">
          <p className="text-xs font-medium text-[#5E6B63] dark:text-[#96A69C]">
            {t.dashboard.kpiPotentialAlerts}
          </p>
          <p className="mt-2 text-3xl font-semibold font-mono-tabular text-[#9A6316] dark:text-[#E2B25E]">
            {loading ? '—' : metrics.possibleDiseaseCount}
          </p>
          <p className="mt-1.5 text-xs text-[#6B7870] dark:text-[#8E9E94]">
            {t.dashboard.kpiPreliminaryFlags}
          </p>
        </div>

        <div className="p-5 rounded-lg border border-[#E2DCD0] dark:border-[#24322B] bg-[#FFFFFF] dark:bg-[#141E19]">
          <p className="text-xs font-medium text-[#5E6B63] dark:text-[#96A69C]">
            {t.dashboard.kpiVerificationNeeded}
          </p>
          <p className="mt-2 text-3xl font-semibold font-mono-tabular text-[#5C5346] dark:text-[#C4BAAB]">
            {loading ? '—' : metrics.verificationOrUnclearCount}
          </p>
          <p className="mt-1.5 text-xs text-[#6B7870] dark:text-[#8E9E94]">
            {t.dashboard.kpiKvkReview}
          </p>
        </div>
      </section>

      {/* Live Field Weather Summary Widget (Open-Meteo) */}
      <DashboardWeatherWidget
        language={language}
        t={t}
        onOpenWeatherPage={() => onNavigate('weather')}
      />

      {/* Analytics Charts Grid */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Monthly Scanning Trends */}
        <div className="lg:col-span-7 p-6 rounded-lg border border-[#E2DCD0] dark:border-[#24322B] bg-[#FFFFFF] dark:bg-[#141E19]">
          <div className="flex items-center justify-between mb-5">
            <div>
              <h2 className="text-lg font-semibold text-[#14281E] dark:text-[#F3F7F4]">
                {t.dashboard.chartActivityTitle}
              </h2>
              <p className="text-xs text-[#647169] dark:text-[#96A69C] mt-0.5">
                {t.dashboard.kpiHealthyResults} vs. {t.dashboard.kpiPotentialAlerts}
              </p>
            </div>
            <BarChart3 className="w-4 h-4 text-[#647169]" aria-hidden="true" />
          </div>

          {metrics.monthlyTrends.length === 0 ? (
            <div className="h-60 flex items-center justify-center text-xs text-[#647169]">
              No scan records yet.
            </div>
          ) : (
            <div className="h-64 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={metrics.monthlyTrends} margin={{ top: 8, right: 12, left: -16, bottom: 0 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke={gridColor} vertical={false} />
                  <XAxis dataKey="label" tick={{ fill: axisColor, fontSize: 12 }} axisLine={false} tickLine={false} />
                  <YAxis allowDecimals={false} tick={{ fill: axisColor, fontSize: 12 }} axisLine={false} tickLine={false} />
                  <Tooltip contentStyle={tooltipStyle} />
                  <Bar dataKey="healthy" name={t.dashboard.kpiHealthyResults} fill="#2D6A4F" radius={[3, 3, 0, 0]} maxBarSize={36} />
                  <Bar dataKey="issues" name={t.dashboard.kpiPotentialAlerts} fill="#C9972C" radius={[3, 3, 0, 0]} maxBarSize={36} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          )}
        </div>

        {/* Healthy vs Issue Distribution */}
        <div className="lg:col-span-5 p-6 rounded-lg border border-[#E2DCD0] dark:border-[#24322B] bg-[#FFFFFF] dark:bg-[#141E19] flex flex-col">
          <h2 className="text-lg font-semibold text-[#14281E] dark:text-[#F3F7F4]">
            {t.dashboard.chartDistributionTitle}
          </h2>
          <p className="text-xs text-[#647169] dark:text-[#96A69C] mt-0.5 mb-4">
            {metrics.totalScans} {t.dashboard.scansUnit}
          </p>

          {pieData.length === 0 ? (
            <div className="flex-1 flex items-center justify-center text-xs text-[#647169]">
              No scan records yet.
            </div>
          ) : (
            <div className="flex-1 flex flex-col justify-between">
              <div className="h-48 w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie
                      data={pieData}
                      dataKey="value"
                      nameKey="name"
                      cx="50%"
                      cy="50%"
                      innerRadius={52}
                      outerRadius={78}
                      paddingAngle={2}
                    >
                      {pieData.map((entry) => (
                        <Cell
                          key={entry.rawStatus}
                          fill={STATUS_COLORS[entry.rawStatus] ?? '#7A6F63'}
                        />
                      ))}
                    </Pie>
                    <Tooltip contentStyle={tooltipStyle} />
                  </PieChart>
                </ResponsiveContainer>
              </div>
              <ul className="mt-3 space-y-2 border-t border-[#ECE7DC] dark:border-[#223029] pt-3">
                {metrics.statusDistribution.map((item) => (
                  <li key={item.status} className="flex items-center justify-between text-xs">
                    <span className="flex items-center gap-2 text-[#3C4B43] dark:text-[#C0CEC5]">
                      <span
                        className="w-2.5 h-2.5 rounded-xs shrink-0"
                        style={{ backgroundColor: STATUS_COLORS[item.status] }}
                        aria-hidden="true"
                      />
                      <span>{t.statuses[item.status]}</span>
                    </span>
                    <span className="font-mono-tabular font-medium text-[#18221D] dark:text-[#EEF2EF]">
                      {item.count}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      </section>

      {/* Crop Category Chart + Frequently Scanned Crops */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div className="lg:col-span-5 p-6 rounded-lg border border-[#E2DCD0] dark:border-[#24322B] bg-[#FFFFFF] dark:bg-[#141E19]">
          <h2 className="text-lg font-semibold text-[#14281E] dark:text-[#F3F7F4]">
            {t.dashboard.chartCropTitle}
          </h2>
          <p className="text-xs text-[#647169] dark:text-[#96A69C] mt-0.5 mb-5">
            {t.dashboard.frequentCropsTitle}
          </p>
          <div className="h-52 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={cropChartData} layout="vertical" margin={{ top: 4, right: 16, left: 10, bottom: 4 }}>
                <CartesianGrid strokeDasharray="3 3" stroke={gridColor} horizontal={false} />
                <XAxis type="number" allowDecimals={false} tick={{ fill: axisColor, fontSize: 12 }} axisLine={false} tickLine={false} />
                <YAxis type="category" dataKey="name" width={88} tick={{ fill: axisColor, fontSize: 12 }} axisLine={false} tickLine={false} />
                <Tooltip contentStyle={tooltipStyle} />
                <Bar dataKey="total" name={t.dashboard.kpiTotalScans} fill="#1B4332" radius={[0, 3, 3, 0]} maxBarSize={24} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Recent Preventive Recommendations */}
        <div className="lg:col-span-7 p-6 rounded-lg border border-[#E2DCD0] dark:border-[#24322B] bg-[#FFFFFF] dark:bg-[#141E19]">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg font-semibold text-[#14281E] dark:text-[#F3F7F4]">
              {t.dashboard.recentRecommendationsTitle}
            </h2>
            <button
              type="button"
              onClick={() => onNavigate('diseases')}
              className="text-xs font-medium text-[#1B4332] dark:text-[#74C69D] hover:underline whitespace-nowrap cursor-pointer"
            >
              {t.nav.diseases} →
            </button>
          </div>

          {recentRecommendations.length === 0 ? (
            <p className="text-sm text-[#647169] dark:text-[#96A69C] py-6">
              Run a crop leaf scan to generate preventive next-step guidance.
            </p>
          ) : (
            <ul className="divide-y divide-[#ECE7DC] dark:divide-[#223029]">
              {recentRecommendations.map((rec) => (
                <li key={rec.scanId} className="py-3.5 first:pt-0 last:pb-0">
                  <div className="flex items-center justify-between gap-2 text-xs text-[#647169] dark:text-[#96A69C] mb-1">
                    <span className="font-medium text-[#18221D] dark:text-[#EEF2EF]">
                      {rec.crop} · <span className="font-mono-tabular">{rec.scanId}</span>
                    </span>
                    <span>{rec.isDemo ? t.dashboard.demoTag : t.dashboard.liveTag}</span>
                  </div>
                  <p className="text-sm text-[#3A4841] dark:text-[#C5D3CA] leading-relaxed">
                    {rec.step}
                  </p>
                </li>
              ))}
            </ul>
          )}
        </div>
      </section>

      {/* Recent Screening Activity Table */}
      <section className="rounded-lg border border-[#E2DCD0] dark:border-[#24322B] bg-[#FFFFFF] dark:bg-[#141E19] overflow-hidden">
        <div className="px-6 py-4 border-b border-[#ECE7DC] dark:border-[#223029] flex items-center justify-between gap-4">
          <h2 className="text-lg font-semibold text-[#14281E] dark:text-[#F3F7F4]">
            {t.dashboard.recentActivityTitle}
          </h2>
          <button
            type="button"
            onClick={() => onNavigate('history')}
            className="inline-flex items-center gap-1.5 text-xs font-medium text-[#1B4332] dark:text-[#74C69D] hover:underline whitespace-nowrap cursor-pointer"
          >
            <span>{t.dashboard.viewAllHistory}</span>
            <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
          </button>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-[#ECE7DC] dark:border-[#223029] text-xs text-[#647169] dark:text-[#96A69C] bg-[#FAF8F4] dark:bg-[#111A16]">
                <th className="py-3 px-6 font-medium">{t.history.scanId}</th>
                <th className="py-3 px-4 font-medium">{t.history.crop}</th>
                <th className="py-3 px-4 font-medium">{t.history.result}</th>
                <th className="py-3 px-4 font-medium">{t.history.status}</th>
                <th className="py-3 px-6 font-medium text-right">{t.history.dateTime}</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#ECE7DC] dark:divide-[#223029] text-sm">
              {scans.slice(0, 5).map((scan) => (
                <tr
                  key={scan.id}
                  className="hover:bg-[#F7F4EE] dark:hover:bg-[#192620] transition-colors"
                >
                  <td className="py-3 px-6 font-mono-tabular text-xs font-medium">
                    <button
                      type="button"
                      onClick={() => onInspectScan(scan.id)}
                      className="text-[#1B4332] dark:text-[#74C69D] hover:underline cursor-pointer"
                    >
                      {scan.id}
                    </button>
                    {scan.is_demo && (
                      <span className="ml-2 text-[11px] font-sans text-[#7A6F63] dark:text-[#9BA8A0]">
                        · {t.dashboard.demoTag}
                      </span>
                    )}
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
                  <td className="py-3 px-6 text-right font-mono-tabular text-xs text-[#647169] dark:text-[#96A69C] whitespace-nowrap">
                    {formatReadableDate(scan.created_at)}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}
