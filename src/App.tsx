import { useEffect, useMemo, useState } from 'react';
import { AdmissionsGuide, SubmittedInquiry } from './components/AdmissionsGuide';
import { CampusMapDirectory } from './components/CampusMapDirectory';
import { ComparisonTool } from './components/ComparisonTool';
import { FacultyStaffDirectory } from './components/FacultyStaffDirectory';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { InstitutionDirectory } from './components/InstitutionDirectory';
import { InstitutionModal } from './components/InstitutionModal';
import { ProgramExplorer } from './components/ProgramExplorer';
import { INSTITUTIONS, Institution } from './data/pindiBhattianData';
import {
  InstitutionFilterState,
  filterInstitutions,
  toggleCompareSelection,
} from './utils/eduLogic';

const STORAGE_COMPARE_KEY = 'pb_eduguide_compare_ids_v1';
const STORAGE_DOCS_KEY = 'pb_eduguide_checked_docs_v1';
const STORAGE_INQUIRIES_KEY = 'pb_eduguide_inquiries_v1';

const DEFAULT_COMPARE_IDS = ['tevta-pb', 'punjab-pb', 'superior-pb'];

const INITIAL_FILTERS: InstitutionFilterState = {
  category: 'All',
  genderWing: 'All',
  programLevel: 'All',
  quickHero: 'All',
  searchQuery: '',
};

function loadJsonStorage<T>(key: string, fallback: T): T {
  try {
    const raw = window.localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

export default function App() {
  const [filters, setFilters] = useState<InstitutionFilterState>(INITIAL_FILTERS);
  const [activeModalInstitution, setActiveModalInstitution] = useState<Institution | null>(null);
  const [compareIds, setCompareIds] = useState<string[]>(() =>
    loadJsonStorage<string[]>(STORAGE_COMPARE_KEY, DEFAULT_COMPARE_IDS),
  );
  const [compareLimitMessage, setCompareLimitMessage] = useState<string | null>(null);

  const [checkedDocs, setCheckedDocs] = useState<string[]>(() =>
    loadJsonStorage<string[]>(STORAGE_DOCS_KEY, []),
  );
  const [selectedInstitutionForInquiry, setSelectedInstitutionForInquiry] =
    useState<string>('punjab-pb');
  const [recentInquiries, setRecentInquiries] = useState<SubmittedInquiry[]>(() =>
    loadJsonStorage<SubmittedInquiry[]>(STORAGE_INQUIRIES_KEY, []),
  );

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_COMPARE_KEY, JSON.stringify(compareIds));
    } catch {
      // Ignore storage quota issues
    }
  }, [compareIds]);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_DOCS_KEY, JSON.stringify(checkedDocs));
    } catch {
      // Ignore storage quota issues
    }
  }, [checkedDocs]);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_INQUIRIES_KEY, JSON.stringify(recentInquiries));
    } catch {
      // Ignore storage quota issues
    }
  }, [recentInquiries]);

  const filteredInstitutions = useMemo(
    () => filterInstitutions(INSTITUTIONS, filters),
    [filters],
  );

  const handleNavigateSection = (sectionId: string) => {
    const el = document.getElementById(sectionId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleUpdateFilters = (patch: Partial<InstitutionFilterState>) => {
    setFilters((prev) => ({ ...prev, ...patch }));
  };

  const handleResetFilters = () => {
    setFilters(INITIAL_FILTERS);
    setCompareLimitMessage(null);
  };

  const handleToggleCompare = (institutionId: string) => {
    const result = toggleCompareSelection(compareIds, institutionId, 3);
    setCompareIds(result.nextIds);
    if (result.limitReached) {
      setCompareLimitMessage('You can compare up to 3 campuses at once. Remove one to add another.');
    } else {
      setCompareLimitMessage(null);
    }
  };

  const handleSelectPresetCompare = (ids: string[]) => {
    setCompareIds(ids.slice(0, 3));
    setCompareLimitMessage(null);
  };

  const handleClearCompare = () => {
    setCompareIds([]);
    setCompareLimitMessage(null);
  };

  const handleToggleDoc = (docId: string) => {
    setCheckedDocs((prev) =>
      prev.includes(docId) ? prev.filter((id) => id !== docId) : [...prev, docId],
    );
  };

  const handleAddInquiry = (inquiry: SubmittedInquiry) => {
    setRecentInquiries((prev) => [inquiry, ...prev].slice(0, 5));
  };

  const handleRequestCallbackFromModal = (institutionId: string) => {
    setSelectedInstitutionForInquiry(institutionId);
    setActiveModalInstitution(null);
    handleNavigateSection('admissions');
  };

  return (
    <div className="min-h-screen bg-[#F8FAF8] text-stone-900">
      <Header onNavigateSection={handleNavigateSection} />

      <main>
        <HeroSection
          quickHero={filters.quickHero}
          searchQuery={filters.searchQuery}
          onQuickHeroChange={(quickHero) => handleUpdateFilters({ quickHero })}
          onSearchChange={(searchQuery) => handleUpdateFilters({ searchQuery })}
          onNavigateSection={handleNavigateSection}
        />

        <InstitutionDirectory
          institutions={filteredInstitutions}
          totalCount={INSTITUTIONS.length}
          filters={filters}
          compareIds={compareIds}
          compareLimitMessage={compareLimitMessage}
          onUpdateFilters={handleUpdateFilters}
          onResetFilters={handleResetFilters}
          onSelectInstitution={(inst) => setActiveModalInstitution(inst)}
          onToggleCompare={handleToggleCompare}
        />

        <FacultyStaffDirectory />

        <ProgramExplorer />

        <ComparisonTool
          compareIds={compareIds}
          onToggleCompare={handleToggleCompare}
          onSelectPreset={handleSelectPresetCompare}
          onClearCompare={handleClearCompare}
          onNavigateDirectory={() => handleNavigateSection('directory')}
        />

        <AdmissionsGuide
          checkedDocs={checkedDocs}
          onToggleDoc={handleToggleDoc}
          selectedInstitutionForInquiry={selectedInstitutionForInquiry}
          onSelectInstitutionForInquiry={setSelectedInstitutionForInquiry}
          recentInquiries={recentInquiries}
          onAddInquiry={handleAddInquiry}
        />

        <CampusMapDirectory onSelectInstitution={(inst) => setActiveModalInstitution(inst)} />
      </main>

      <Footer onNavigateSection={handleNavigateSection} />

      <InstitutionModal
        institution={activeModalInstitution}
        onClose={() => setActiveModalInstitution(null)}
        onRequestCallback={handleRequestCallbackFromModal}
      />
    </div>
  );
}
