import { useCallback, useEffect, useState } from 'react';
import type { CropInfo, CropScan, DiseaseClass, LanguageCode } from '../shared/types.ts';
import { TRANSLATIONS, type NavSection } from './translations/index.ts';
import { krishitApi } from './services/api.ts';
import { AppShell } from './layouts/AppShell.tsx';
import { DashboardPage } from './pages/DashboardPage.tsx';
import { ScanCropPage } from './pages/ScanCropPage.tsx';
import { ScanHistoryPage } from './pages/ScanHistoryPage.tsx';
import { CropLibraryPage } from './pages/CropLibraryPage.tsx';
import { DiseaseLibraryPage } from './pages/DiseaseLibraryPage.tsx';
import { AssistantPage } from './pages/AssistantPage.tsx';
import { WeatherInsightsPage } from './pages/WeatherInsightsPage.tsx';
import { ReportsPage } from './pages/ReportsPage.tsx';
import { SettingsPage } from './pages/SettingsPage.tsx';

function getStoredTheme(): 'light' | 'dark' {
  if (typeof window === 'undefined') return 'light';
  const saved = window.localStorage.getItem('krishit_theme');
  return saved === 'dark' ? 'dark' : 'light';
}

function getStoredLanguage(): LanguageCode {
  if (typeof window === 'undefined') return 'en';
  const saved = window.localStorage.getItem('krishit_language');
  if (saved === 'gu' || saved === 'hi' || saved === 'en') return saved;
  return 'en';
}

export default function App() {
  const [activeSection, setActiveSection] = useState<NavSection>('dashboard');
  const [theme, setTheme] = useState<'light' | 'dark'>(getStoredTheme);
  const [language, setLanguage] = useState<LanguageCode>(getStoredLanguage);

  const [userName, setUserName] = useState<string>(() =>
    typeof window !== 'undefined'
      ? window.localStorage.getItem('krishit_user_name') || 'Rameshbhai Patel'
      : 'Rameshbhai Patel'
  );
  const [userRegion, setUserRegion] = useState<string>(() =>
    typeof window !== 'undefined'
      ? window.localStorage.getItem('krishit_user_region') || 'Anand, Gujarat'
      : 'Anand, Gujarat'
  );

  const [crops, setCrops] = useState<CropInfo[]>([]);
  const [diseases, setDiseases] = useState<DiseaseClass[]>([]);
  const [scans, setScans] = useState<CropScan[]>([]);
  const [storageMode, setStorageMode] = useState<string>('Local Development Persistence');
  const [geminiConfigured, setGeminiConfigured] = useState<boolean>(false);
  const [loading, setLoading] = useState<boolean>(true);

  // Contextual deep-links between views
  const [selectedScanForHistory, setSelectedScanForHistory] = useState<string | null>(null);
  const [selectedCropForLibrary, setSelectedCropForLibrary] = useState<string | null>(null);
  const [selectedDiseaseForLibrary, setSelectedDiseaseForLibrary] = useState<string | null>(null);
  const [selectedScanForAssistant, setSelectedScanForAssistant] = useState<string | null>(null);

  // Sync Tailwind dark class on <html>
  useEffect(() => {
    const root = document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    window.localStorage.setItem('krishit_theme', theme);
  }, [theme]);

  useEffect(() => {
    window.localStorage.setItem('krishit_language', language);
    document.documentElement.lang = language;
  }, [language]);

  const loadInitialData = useCallback(async () => {
    setLoading(true);
    try {
      const [healthRes, cropsRes, diseasesRes, scansRes] = await Promise.all([
        krishitApi.getHealth(),
        krishitApi.getCrops(),
        krishitApi.getDiseases(),
        krishitApi.getScans(),
      ]);
      setGeminiConfigured(healthRes.gemini_configured);
      setStorageMode(scansRes.storage_mode || healthRes.storage_mode);
      setCrops(cropsRes);
      setDiseases(diseasesRes);
      setScans(scansRes.scans);
    } catch {
      // Errors are surfaced on individual action requests
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    void loadInitialData();
  }, [loadInitialData]);

  const t = TRANSLATIONS[language];

  const handleScanCreated = (newScan: CropScan) => {
    setScans((prev) => [newScan, ...prev.filter((s) => s.id !== newScan.id)]);
  };

  const handleDeleteScan = async (id: string) => {
    await krishitApi.deleteScan(id);
    setScans((prev) => prev.filter((s) => s.id !== id));
  };

  const handleResetDemoData = async () => {
    const res = await krishitApi.resetDemoScans();
    setScans(res.scans);
  };

  const handleUpdateProfile = (name: string, region: string) => {
    setUserName(name);
    setUserRegion(region);
    window.localStorage.setItem('krishit_user_name', name);
    window.localStorage.setItem('krishit_user_region', region);
  };

  const handleSelectSearchResult = (target: { section: NavSection; itemId?: string }) => {
    if (target.section === 'crops' && target.itemId) {
      setSelectedCropForLibrary(target.itemId);
    } else if (target.section === 'diseases' && target.itemId) {
      setSelectedDiseaseForLibrary(target.itemId);
    } else if (target.section === 'history' && target.itemId) {
      setSelectedScanForHistory(target.itemId);
    }
    setActiveSection(target.section);
  };

  const handleAskAssistantWithScan = (scanId: string) => {
    setSelectedScanForAssistant(scanId);
    setActiveSection('assistant');
  };

  const handleOpenDisease = (diseaseId: string) => {
    setSelectedDiseaseForLibrary(diseaseId);
    setActiveSection('diseases');
  };

  const handleOpenCrop = (cropId: string) => {
    setSelectedCropForLibrary(cropId);
    setActiveSection('crops');
  };

  const handleInspectScan = (scanId: string) => {
    setSelectedScanForHistory(scanId);
    setActiveSection('history');
  };

  return (
    <AppShell
      activeSection={activeSection}
      onNavigate={setActiveSection}
      language={language}
      onLanguageChange={setLanguage}
      theme={theme}
      onToggleTheme={() => setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'))}
      t={t}
      crops={crops}
      diseases={diseases}
      scans={scans}
      userName={userName}
      userRegion={userRegion}
      onSelectSearchResult={handleSelectSearchResult}
    >
      {activeSection === 'dashboard' && (
        <DashboardPage
          scans={scans}
          loading={loading}
          language={language}
          theme={theme}
          t={t}
          onNavigate={setActiveSection}
          onInspectScan={handleInspectScan}
        />
      )}

      {activeSection === 'scan' && (
        <ScanCropPage
          language={language}
          t={t}
          onScanCreated={handleScanCreated}
          onAskAssistantWithScan={handleAskAssistantWithScan}
        />
      )}

      {activeSection === 'history' && (
        <ScanHistoryPage
          scans={scans}
          storageMode={storageMode}
          language={language}
          t={t}
          initialSelectedScanId={selectedScanForHistory}
          onClearInitialSelection={() => setSelectedScanForHistory(null)}
          onDeleteScan={handleDeleteScan}
          onAskAssistantWithScan={handleAskAssistantWithScan}
        />
      )}

      {activeSection === 'crops' && (
        <CropLibraryPage
          crops={crops}
          diseases={diseases}
          language={language}
          t={t}
          initialCropId={selectedCropForLibrary}
          onClearInitialCrop={() => setSelectedCropForLibrary(null)}
          onOpenDisease={handleOpenDisease}
        />
      )}

      {activeSection === 'diseases' && (
        <DiseaseLibraryPage
          crops={crops}
          diseases={diseases}
          language={language}
          t={t}
          initialDiseaseId={selectedDiseaseForLibrary}
          onOpenCrop={handleOpenCrop}
        />
      )}

      {activeSection === 'assistant' && (
        <AssistantPage
          scans={scans}
          language={language}
          t={t}
          initialScanContextId={selectedScanForAssistant}
        />
      )}

      {activeSection === 'weather' && <WeatherInsightsPage language={language} t={t} />}

      {activeSection === 'reports' && (
        <ReportsPage scans={scans} language={language} t={t} />
      )}

      {activeSection === 'settings' && (
        <SettingsPage
          theme={theme}
          onSetTheme={setTheme}
          language={language}
          onLanguageChange={setLanguage}
          userName={userName}
          userRegion={userRegion}
          onUpdateProfile={handleUpdateProfile}
          storageMode={storageMode}
          geminiConfigured={geminiConfigured}
          t={t}
          onResetDemoData={handleResetDemoData}
        />
      )}
    </AppShell>
  );
}
