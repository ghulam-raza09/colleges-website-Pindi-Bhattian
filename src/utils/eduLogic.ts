import {
  Institution,
  ProgramEntry,
  ProgramLevel,
  ProgramTrackTab,
  QuickHeroCategory,
} from '../data/pindiBhattianData';

export interface InstitutionFilterState {
  category: 'All' | Institution['category'];
  genderWing: 'All' | Institution['genderWing'];
  programLevel: 'All' | ProgramLevel;
  quickHero: QuickHeroCategory;
  searchQuery: string;
}

export interface MeritTierResult {
  percentage: number;
  bandLabel: string;
  punjabGuidance: string;
  superiorGuidance: string;
  govtGuidance: string;
  tevtaGuidance: string;
}

export interface InquiryFormInput {
  studentName: string;
  phone: string;
  institutionId: string;
  preferredProgram: string;
  villageOrRoute: string;
}

export interface InquiryValidationResult {
  valid: boolean;
  errors: Partial<Record<keyof InquiryFormInput, string>>;
}

export function filterInstitutions(
  institutions: Institution[],
  filters: InstitutionFilterState,
): Institution[] {
  const query = filters.searchQuery.trim().toLowerCase();

  return institutions.filter((inst) => {
    if (filters.quickHero === 'Degree') {
      const hasDegree =
        inst.programLevels.includes('ADP') || inst.programLevels.includes('BS Degree');
      if (!hasDegree) return false;
    } else if (filters.quickHero === 'Intermediate') {
      if (!inst.programLevels.includes('Intermediate')) return false;
    } else if (filters.quickHero === 'Technical / TEVTA') {
      if (inst.category !== 'Technical / Vocational') return false;
    }

    if (filters.category !== 'All' && inst.category !== filters.category) {
      return false;
    }

    if (filters.genderWing !== 'All' && inst.genderWing !== filters.genderWing) {
      return false;
    }

    if (filters.programLevel !== 'All' && !inst.programLevels.includes(filters.programLevel)) {
      return false;
    }

    if (query) {
      const haystack = [
        inst.name,
        inst.shortName,
        inst.category,
        inst.affiliation,
        inst.landmark,
        ...inst.programsOffered,
        ...inst.transportRoutes,
      ]
        .join(' ')
        .toLowerCase();
      if (!haystack.includes(query)) return false;
    }

    return true;
  });
}

export function filterPrograms(
  programs: ProgramEntry[],
  activeTab: ProgramTrackTab,
  searchQuery: string,
): ProgramEntry[] {
  const query = searchQuery.trim().toLowerCase();

  return programs.filter((prog) => {
    if (activeTab !== 'All' && prog.track !== activeTab) {
      return false;
    }
    if (query) {
      const haystack = [
        prog.title,
        prog.affiliation,
        prog.eligibility,
        prog.careerPath,
        ...prog.offeredBy,
      ]
        .join(' ')
        .toLowerCase();
      if (!haystack.includes(query)) return false;
    }
    return true;
  });
}

export function toggleCompareSelection(
  currentIds: string[],
  targetId: string,
  maxCount = 3,
): { nextIds: string[]; limitReached: boolean } {
  if (currentIds.includes(targetId)) {
    return {
      nextIds: currentIds.filter((id) => id !== targetId),
      limitReached: false,
    };
  }
  if (currentIds.length >= maxCount) {
    return {
      nextIds: currentIds,
      limitReached: true,
    };
  }
  return {
    nextIds: [...currentIds, targetId],
    limitReached: false,
  };
}

export function calculateMeritAssessment(
  obtainedRaw: number,
  totalRaw: number,
): { ok: true; result: MeritTierResult } | { ok: false; error: string } {
  if (!Number.isFinite(obtainedRaw) || !Number.isFinite(totalRaw) || totalRaw <= 0) {
    return { ok: false, error: 'Total marks must be a positive number (e.g. 1100 or 1200).' };
  }
  if (obtainedRaw < 0 || obtainedRaw > totalRaw) {
    return { ok: false, error: 'Obtained marks must be between 0 and total marks.' };
  }

  const percentage = Math.round((obtainedRaw / totalRaw) * 10000) / 100;

  if (percentage >= 85) {
    return {
      ok: true,
      result: {
        percentage,
        bandLabel: 'Distinction Tier (85%+)',
        punjabGuidance: 'Eligible for top PGC Merit Scholarship tiers (75%–100% tuition waiver subject to campus policy).',
        superiorGuidance: 'Eligible for Superior High-Merit Fee Waiver across FSc/ICS & ADP pathways.',
        govtGuidance: 'Strong standing for Morning Science merit list + PEEF Merit Scholarship.',
        tevtaGuidance: 'Priority admission in 3-Year DAE Electrical/Mechanical & Solar PV tracks.',
      },
    };
  }

  if (percentage >= 70) {
    return {
      ok: true,
      result: {
        percentage,
        bandLabel: 'High Merit Tier (70% – 84.99%)',
        punjabGuidance: 'Eligible for partial PGC merit scholarship and FSc Pre-Medical/Engineering/ICS.',
        superiorGuidance: 'Eligible for Superior merit slab concessions on FSc, ICS, and I.Com.',
        govtGuidance: 'Competitive for Morning FSc/ICS & ADP merit lists in Boys & Women Govt. Colleges.',
        tevtaGuidance: 'Qualifies for all DAE and Solar/HVACR/IT skill certifications.',
      },
    };
  }

  if (percentage >= 55) {
    return {
      ok: true,
      result: {
        percentage,
        bandLabel: 'Standard Science & ICS Tier (55% – 69.99%)',
        punjabGuidance: 'Eligible for ICS, I.Com, FA, and standard FSc admission evaluation.',
        superiorGuidance: 'Eligible for ICS, I.Com, FA & need-based installment/concession review.',
        govtGuidance: 'Good fit for ICS, FA, and Evening/Second-shift Intermediate or ADP tracks.',
        tevtaGuidance: 'Full eligibility for DAE & hands-on Electrical, Auto, Welding, and IT trades.',
      },
    };
  }

  return {
    ok: true,
    result: {
      percentage,
      bandLabel: 'Foundation & Vocational Tier (< 55%)',
      punjabGuidance: 'Eligible for FA Humanities & I.Com admission review.',
      superiorGuidance: 'Eligible for FA Humanities, I.Com & career-readiness counseling.',
      govtGuidance: 'Eligible for FA Humanities / General Arts & PEEF need-based support review.',
      tevtaGuidance: 'Ideal fit for TEVTA 6–12 month practical trades (Electrical, Solar, Auto-Mechanic, Welding, IT).',
    },
  };
}

export function validateInquiryForm(input: InquiryFormInput): InquiryValidationResult {
  const errors: Partial<Record<keyof InquiryFormInput, string>> = {};

  if (input.studentName.trim().length < 2) {
    errors.studentName = 'Please enter the student’s full name (at least 2 characters).';
  }

  const normalizedPhone = input.phone.replace(/[\s-]/g, '');
  const pakPhoneRegex = /^((\+92)?0?3\d{9}|0547\d{6,7})$/;
  if (!pakPhoneRegex.test(normalizedPhone)) {
    errors.phone = 'Enter a valid Pakistani mobile or landline number (e.g. 0300-1234567).';
  }

  if (!input.institutionId.trim()) {
    errors.institutionId = 'Please select a campus or institute.';
  }

  if (!input.preferredProgram.trim()) {
    errors.preferredProgram = 'Please choose a preferred degree, Intermediate, or TEVTA trade.';
  }

  return {
    valid: Object.keys(errors).length === 0,
    errors,
  };
}

export interface StaffFilterState {
  institutionId: string;
  roleCategory: 'All' | 'Principal & Vice Principal' | 'Department Teachers' | 'Admin & Lab Staff';
  department: string;
  searchQuery: string;
}

export function filterStaffMembers<
  T extends {
    name: string;
    roleTitle: string;
    roleCategory: string;
    department: string;
    institutionId: string;
    institutionShortName: string;
    qualification: string;
  },
>(staff: T[], filters: StaffFilterState): T[] {
  const query = filters.searchQuery.trim().toLowerCase();

  return staff.filter((member) => {
    if (filters.institutionId !== 'All' && member.institutionId !== filters.institutionId) {
      return false;
    }

    if (filters.roleCategory !== 'All' && member.roleCategory !== filters.roleCategory) {
      return false;
    }

    if (filters.department !== 'All' && member.department !== filters.department) {
      return false;
    }

    if (query) {
      const haystack = [
        member.name,
        member.roleTitle,
        member.roleCategory,
        member.department,
        member.institutionShortName,
        member.qualification,
      ]
        .join(' ')
        .toLowerCase();
      if (!haystack.includes(query)) return false;
    }

    return true;
  });
}

