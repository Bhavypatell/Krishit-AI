import { useMemo, useState } from 'react';
import {
  Bell,
  BookOpen,
  CloudSun,
  FileBarChart2,
  History,
  LayoutDashboard,
  Menu,
  MessageSquareText,
  Moon,
  ScanLine,
  Search,
  Settings,
  Sprout,
  Stethoscope,
  Sun,
  User,
  X,
} from 'lucide-react';
import type { CropInfo, CropScan, DiseaseClass, LanguageCode } from '../../shared/types.ts';
import type { NavSection, TranslationDictionary } from '../translations/index.ts';
import { formatReadableDate } from '../utils/analytics.ts';

interface AppShellProps {
  activeSection: NavSection;
  onNavigate: (section: NavSection) => void;
  language: LanguageCode;
  onLanguageChange: (lang: LanguageCode) => void;
  theme: 'light' | 'dark';
  onToggleTheme: () => void;
  t: TranslationDictionary;
  crops: CropInfo[];
  diseases: DiseaseClass[];
  scans: CropScan[];
  userName: string;
  userRegion: string;
  onSelectSearchResult: (target: { section: NavSection; itemId?: string }) => void;
  children: React.ReactNode;
}

const NAV_ITEMS: Array<{ id: NavSection; icon: typeof LayoutDashboard }> = [
  { id: 'dashboard', icon: LayoutDashboard },
  { id: 'scan', icon: ScanLine },
  { id: 'history', icon: History },
  { id: 'crops', icon: Sprout },
  { id: 'diseases', icon: Stethoscope },
  { id: 'assistant', icon: MessageSquareText },
  { id: 'weather', icon: CloudSun },
  { id: 'reports', icon: FileBarChart2 },
  { id: 'settings', icon: Settings },
];

export function AppShell({
  activeSection,
  onNavigate,
  language,
  onLanguageChange,
  theme,
  onToggleTheme,
  t,
  crops,
  diseases,
  scans,
  userName,
  userRegion,
  onSelectSearchResult,
  children,
}: AppShellProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [searchFocused, setSearchFocused] = useState(false);
  const [alertsOpen, setAlertsOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);

  const alertScans = useMemo(
    () =>
      scans
        .filter(
          (s) =>
            s.screening_status === 'Possible disease indicators' ||
            s.screening_status === 'Needs further verification'
        )
        .slice(0, 5),
    [scans]
  );

  const searchResults = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return [];
    const results: Array<{
      key: string;
      type: string;
      title: string;
      subtitle: string;
      section: NavSection;
      itemId?: string;
    }> = [];

    for (const crop of crops) {
      if (
        crop.crop_name.toLowerCase().includes(q) ||
        crop.scientific_name.toLowerCase().includes(q) ||
        crop.category.toLowerCase().includes(q) ||
        (crop.localized_names?.gu.toLowerCase().includes(q) ?? false) ||
        (crop.localized_names?.hi.toLowerCase().includes(q) ?? false)
      ) {
        results.push({
          key: `crop-${crop.id}`,
          type: t.nav.crops,
          title:
            language === 'gu'
              ? crop.localized_names?.gu || crop.crop_name
              : language === 'hi'
                ? crop.localized_names?.hi || crop.crop_name
                : crop.crop_name,
          subtitle: `${crop.category} · ${crop.scientific_name}`,
          section: 'crops',
          itemId: crop.id,
        });
      }
    }

    for (const d of diseases) {
      if (
        d.disease_name.toLowerCase().includes(q) ||
        d.crop_name.toLowerCase().includes(q) ||
        d.pathogen_name.toLowerCase().includes(q) ||
        (d.localized_names?.gu.toLowerCase().includes(q) ?? false) ||
        (d.localized_names?.hi.toLowerCase().includes(q) ?? false)
      ) {
        results.push({
          key: `dis-${d.id}`,
          type: t.nav.diseases,
          title: `${d.crop_name}: ${d.disease_name}`,
          subtitle: d.pathogen_name,
          section: 'diseases',
          itemId: d.id,
        });
      }
    }

    for (const s of scans) {
      if (
        s.id.toLowerCase().includes(q) ||
        s.crop_type.toLowerCase().includes(q) ||
        s.possible_condition.toLowerCase().includes(q)
      ) {
        results.push({
          key: `scan-${s.id}`,
          type: t.nav.history,
          title: `${s.id} · ${s.crop_type}`,
          subtitle: s.possible_condition,
          section: 'history',
          itemId: s.id,
        });
      }
    }

    return results.slice(0, 8);
  }, [searchQuery, crops, diseases, scans, language, t.nav.crops, t.nav.diseases, t.nav.history]);

  const handleNavClick = (section: NavSection) => {
    onNavigate(section);
    setMobileMenuOpen(false);
    setAlertsOpen(false);
    setProfileOpen(false);
  };

  return (
    <div className="min-h-screen flex bg-[#FAF8F4] dark:bg-[#0E1512] text-[#18221D] dark:text-[#EEF2EF]">
      {/* Desktop Sidebar */}
      <aside
        aria-label="Primary navigation"
        className="hidden lg:flex lg:flex-col lg:w-64 lg:shrink-0 border-r border-[#E2DCD0] dark:border-[#24322B] bg-[#F4F0E8] dark:bg-[#131C18]"
      >
        <div className="h-16 px-6 flex items-center gap-3 border-b border-[#E2DCD0] dark:border-[#24322B]">
          <div className="w-8 h-8 rounded-md bg-[#1B4332] dark:bg-[#2D6A4F] text-[#FAF8F4] flex items-center justify-center shrink-0">
            <Sprout className="w-4 h-4" aria-hidden="true" />
          </div>
          <span className="font-editorial text-lg font-semibold tracking-tight text-[#14281E] dark:text-[#F2F6F3] whitespace-nowrap">
            Krishit AI
          </span>
        </div>

        <nav className="flex-1 px-3 py-5 space-y-1 overflow-y-auto">
          {NAV_ITEMS.map(({ id, icon: Icon }) => {
            const active = activeSection === id;
            return (
              <button
                key={id}
                type="button"
                onClick={() => handleNavClick(id)}
                aria-current={active ? 'page' : undefined}
                className={`w-full flex items-center gap-3 px-3 py-2.5 text-sm font-medium rounded-md transition-colors text-left cursor-pointer ${
                  active
                    ? 'bg-[#1B4332] text-[#FAF8F4] dark:bg-[#2D6A4F] dark:text-[#FAF8F4]'
                    : 'text-[#3C4B43] dark:text-[#B9C6BE] hover:bg-[#EAE4D8] dark:hover:bg-[#1B2822] hover:text-[#14281E] dark:hover:text-[#F2F6F3]'
                }`}
              >
                <Icon className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span className="truncate">{t.nav[id]}</span>
              </button>
            );
          })}
        </nav>

        <div className="px-5 py-4 border-t border-[#E2DCD0] dark:border-[#24322B] text-xs text-[#647169] dark:text-[#8E9E94] leading-relaxed">
          <div className="flex items-center gap-2 font-medium text-[#2D4739] dark:text-[#C5D3CA] mb-1">
            <BookOpen className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
            <span>Innovation Village</span>
          </div>
          <p>{t.brandTagline}</p>
        </div>
      </aside>

      {/* Mobile Sidebar Drawer */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-50 lg:hidden flex">
          <div
            className="fixed inset-0 bg-black/50"
            onClick={() => setMobileMenuOpen(false)}
            aria-hidden="true"
          />
          <aside
            aria-label="Mobile navigation"
            className="relative w-72 max-w-[85vw] bg-[#F4F0E8] dark:bg-[#131C18] border-r border-[#E2DCD0] dark:border-[#24322B] flex flex-col h-full z-10"
          >
            <div className="h-14 px-5 flex items-center justify-between border-b border-[#E2DCD0] dark:border-[#24322B]">
              <div className="flex items-center gap-2.5">
                <div className="w-7 h-7 rounded-md bg-[#1B4332] dark:bg-[#2D6A4F] text-[#FAF8F4] flex items-center justify-center">
                  <Sprout className="w-4 h-4" aria-hidden="true" />
                </div>
                <span className="font-editorial text-base font-semibold text-[#14281E] dark:text-[#F2F6F3]">
                  Krishit AI
                </span>
              </div>
              <button
                type="button"
                onClick={() => setMobileMenuOpen(false)}
                aria-label={t.topbar.menuClose}
                className="p-2 rounded-md text-[#3C4B43] dark:text-[#B9C6BE] hover:bg-[#EAE4D8] dark:hover:bg-[#1B2822]"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <nav className="flex-1 px-3 py-4 space-y-1 overflow-y-auto">
              {NAV_ITEMS.map(({ id, icon: Icon }) => {
                const active = activeSection === id;
                return (
                  <button
                    key={id}
                    type="button"
                    onClick={() => handleNavClick(id)}
                    aria-current={active ? 'page' : undefined}
                    className={`w-full flex items-center gap-3 px-3 py-3 text-sm font-medium rounded-md transition-colors text-left ${
                      active
                        ? 'bg-[#1B4332] text-[#FAF8F4] dark:bg-[#2D6A4F]'
                        : 'text-[#3C4B43] dark:text-[#B9C6BE] hover:bg-[#EAE4D8] dark:hover:bg-[#1B2822]'
                    }`}
                  >
                    <Icon className="w-4 h-4 shrink-0" aria-hidden="true" />
                    <span className="truncate">{t.nav[id]}</span>
                  </button>
                );
              })}
            </nav>
          </aside>
        </div>
      )}

      {/* Main Column */}
      <div className="flex-1 min-w-0 flex flex-col">
        {/* Top Bar */}
        <header className="sticky top-0 z-30 h-16 px-3 sm:px-6 lg:px-8 flex items-center justify-between gap-2 sm:gap-4 border-b border-[#E2DCD0] dark:border-[#24322B] bg-[#FAF8F4]/95 dark:bg-[#0E1512]/95 backdrop-blur-sm">
          {/* Left: Mobile Trigger + Brand on mobile / Section title on desktop */}
          <div className="flex items-center gap-2 sm:gap-3 min-w-0 shrink-0">
            <button
              type="button"
              onClick={() => setMobileMenuOpen(true)}
              aria-label={t.topbar.menuOpen}
              className="lg:hidden p-2 -ml-1 rounded-md text-[#2D3B34] dark:text-[#C5D3CA] hover:bg-[#EFEAE0] dark:hover:bg-[#1A2620]"
            >
              <Menu className="w-5 h-5" />
            </button>
            <div className="flex items-center gap-2 lg:hidden">
              <Sprout className="w-4 h-4 text-[#1B4332] dark:text-[#74C69D]" aria-hidden="true" />
              <span className="font-editorial text-base font-semibold whitespace-nowrap">
                Krishit AI
              </span>
            </div>
            <div className="hidden lg:flex items-center gap-2 text-sm text-[#5D6B63] dark:text-[#96A69C] whitespace-nowrap">
              <span className="font-medium text-[#18221D] dark:text-[#EEF2EF]">
                {t.nav[activeSection]}
              </span>
            </div>
          </div>

          {/* Center: Functional Global Search */}
          <div className="relative flex-1 max-w-md hidden sm:block">
            <Search
              className="w-4 h-4 text-[#6B7870] dark:text-[#8E9E94] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
              aria-hidden="true"
            />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              onFocus={() => setSearchFocused(true)}
              onBlur={() => setTimeout(() => setSearchFocused(false), 180)}
              placeholder={t.topbar.searchPlaceholder}
              aria-label={t.topbar.searchPlaceholder}
              className="w-full pl-9 pr-3 py-2 text-sm rounded-md border border-[#DCD5C8] dark:border-[#27362E] bg-[#FFFFFF] dark:bg-[#151F1B] text-[#18221D] dark:text-[#EEF2EF] placeholder:text-[#7A877F] focus:outline-none focus:ring-2 focus:ring-[#2D6A4F]"
            />
            {searchFocused && searchQuery.trim().length > 0 && (
              <div className="absolute left-0 right-0 mt-1.5 rounded-md border border-[#DCD5C8] dark:border-[#27362E] bg-[#FFFFFF] dark:bg-[#151F1B] shadow-lg overflow-hidden z-40">
                {searchResults.length === 0 ? (
                  <p className="px-4 py-3 text-xs text-[#647169] dark:text-[#96A69C]">
                    {t.topbar.searchNoResults}
                  </p>
                ) : (
                  <ul className="divide-y divide-[#ECE7DC] dark:divide-[#223029] max-h-72 overflow-y-auto">
                    {searchResults.map((item) => (
                      <li key={item.key}>
                        <button
                          type="button"
                          onMouseDown={() => {
                            onSelectSearchResult({ section: item.section, itemId: item.itemId });
                            setSearchQuery('');
                            setSearchFocused(false);
                          }}
                          className="w-full px-4 py-2.5 text-left hover:bg-[#F4F0E8] dark:hover:bg-[#1C2A24] transition-colors flex items-center justify-between gap-3"
                        >
                          <div className="min-w-0">
                            <p className="text-sm font-medium text-[#18221D] dark:text-[#EEF2EF] truncate">
                              {item.title}
                            </p>
                            <p className="text-xs text-[#647169] dark:text-[#96A69C] truncate">
                              {item.subtitle}
                            </p>
                          </div>
                          <span className="text-xs text-[#2D6A4F] dark:text-[#74C69D] shrink-0">
                            {item.type}
                          </span>
                        </button>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            )}
          </div>

          {/* Right Controls: Language, Notifications, Theme, User Profile */}
          <div className="flex items-center gap-2 shrink-0">
            <label className="sr-only" htmlFor="topbar-language-select">
              {t.topbar.languageLabel}
            </label>
            <select
              id="topbar-language-select"
              value={language}
              onChange={(e) => onLanguageChange(e.target.value as LanguageCode)}
              aria-label={t.topbar.languageLabel}
              className="h-9 px-2.5 text-xs font-medium rounded-md border border-[#DCD5C8] dark:border-[#27362E] bg-[#FFFFFF] dark:bg-[#151F1B] text-[#18221D] dark:text-[#EEF2EF] focus:outline-none focus:ring-2 focus:ring-[#2D6A4F] cursor-pointer"
            >
              <option value="en">English</option>
              <option value="gu">ગુજરાતી</option>
              <option value="hi">हिन्दी</option>
            </select>

            {/* Notifications */}
            <div className="relative">
              <button
                type="button"
                onClick={() => {
                  setAlertsOpen((prev) => !prev);
                  setProfileOpen(false);
                }}
                aria-label={t.topbar.notifications}
                aria-expanded={alertsOpen}
                className="relative h-9 w-9 flex items-center justify-center rounded-md border border-[#DCD5C8] dark:border-[#27362E] bg-[#FFFFFF] dark:bg-[#151F1B] text-[#2E3C35] dark:text-[#C5D3CA] hover:bg-[#F2EDE4] dark:hover:bg-[#1C2A24] transition-colors cursor-pointer"
              >
                <Bell className="w-4 h-4" />
                {alertScans.length > 0 && (
                  <span className="sr-only">{alertScans.length} alerts</span>
                )}
              </button>

              {alertsOpen && (
                <div className="absolute right-0 mt-2 w-80 rounded-md border border-[#DCD5C8] dark:border-[#27362E] bg-[#FFFFFF] dark:bg-[#151F1B] shadow-lg z-40">
                  <div className="px-4 py-3 border-b border-[#ECE7DC] dark:border-[#223029] flex items-center justify-between">
                    <span className="text-xs font-semibold text-[#18221D] dark:text-[#EEF2EF]">
                      {t.topbar.notifications} ({alertScans.length})
                    </span>
                    <button
                      type="button"
                      onClick={() => setAlertsOpen(false)}
                      aria-label="Close notifications"
                      className="text-xs text-[#647169] hover:text-[#18221D] dark:hover:text-[#EEF2EF]"
                    >
                      <X className="w-3.5 h-3.5" />
                    </button>
                  </div>
                  {alertScans.length === 0 ? (
                    <p className="px-4 py-5 text-xs text-[#647169] dark:text-[#96A69C]">
                      {t.topbar.noAlerts}
                    </p>
                  ) : (
                    <ul className="divide-y divide-[#ECE7DC] dark:divide-[#223029] max-h-72 overflow-y-auto">
                      {alertScans.map((scan) => (
                        <li key={scan.id}>
                          <button
                            type="button"
                            onClick={() => {
                              onSelectSearchResult({ section: 'history', itemId: scan.id });
                              setAlertsOpen(false);
                            }}
                            className="w-full px-4 py-3 text-left hover:bg-[#F4F0E8] dark:hover:bg-[#1C2A24] transition-colors"
                          >
                            <p className="text-xs font-medium text-[#18221D] dark:text-[#EEF2EF]">
                              {scan.crop_type} · {t.statuses[scan.screening_status]}
                            </p>
                            <p className="text-xs text-[#647169] dark:text-[#96A69C] mt-0.5 truncate">
                              {scan.possible_condition}
                            </p>
                            <p className="text-[11px] font-mono-tabular text-[#7A877F] mt-1">
                              {scan.id} · {formatReadableDate(scan.created_at)}
                            </p>
                          </button>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              )}
            </div>

            {/* Theme Toggle */}
            <button
              type="button"
              onClick={onToggleTheme}
              aria-label={theme === 'dark' ? t.topbar.themeLight : t.topbar.themeDark}
              title={theme === 'dark' ? t.topbar.themeLight : t.topbar.themeDark}
              className="h-9 w-9 flex items-center justify-center rounded-md border border-[#DCD5C8] dark:border-[#27362E] bg-[#FFFFFF] dark:bg-[#151F1B] text-[#2E3C35] dark:text-[#C5D3CA] hover:bg-[#F2EDE4] dark:hover:bg-[#1C2A24] transition-colors cursor-pointer"
            >
              {theme === 'dark' ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
            </button>

            {/* User Profile */}
            <div className="relative">
              <button
                type="button"
                onClick={() => {
                  setProfileOpen((prev) => !prev);
                  setAlertsOpen(false);
                }}
                aria-label={t.topbar.demoUser}
                aria-expanded={profileOpen}
                className="h-9 px-2.5 flex items-center gap-2 rounded-md border border-[#DCD5C8] dark:border-[#27362E] bg-[#FFFFFF] dark:bg-[#151F1B] text-xs font-medium text-[#18221D] dark:text-[#EEF2EF] hover:bg-[#F2EDE4] dark:hover:bg-[#1C2A24] transition-colors cursor-pointer whitespace-nowrap"
              >
                <User className="w-3.5 h-3.5 text-[#2D6A4F] dark:text-[#74C69D]" aria-hidden="true" />
                <span className="hidden md:inline max-w-[110px] truncate">{userName}</span>
              </button>

              {profileOpen && (
                <div className="absolute right-0 mt-2 w-64 rounded-md border border-[#DCD5C8] dark:border-[#27362E] bg-[#FFFFFF] dark:bg-[#151F1B] shadow-lg p-4 z-40">
                  <p className="text-sm font-semibold text-[#18221D] dark:text-[#EEF2EF]">
                    {userName}
                  </p>
                  <p className="text-xs text-[#647169] dark:text-[#96A69C] mt-0.5">
                    {userRegion} · {t.topbar.demoModeLabel}
                  </p>
                  <div className="mt-3 pt-3 border-t border-[#ECE7DC] dark:border-[#223029]">
                    <button
                      type="button"
                      onClick={() => handleNavClick('settings')}
                      className="w-full text-left text-xs font-medium text-[#1B4332] dark:text-[#74C69D] hover:underline"
                    >
                      {t.nav.settings} →
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>
        </header>

        {/* Main Viewport */}
        <main className="flex-1 w-full max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8">
          {children}
        </main>
      </div>
    </div>
  );
}
