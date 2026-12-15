import React, { useMemo, useState } from 'react';
import { RotateCcw, Search } from 'lucide-react';
import {
  INSTITUTIONS,
  STAFF_DIRECTORY,
  StaffMember,
  StaffRoleCategory,
} from '../data/pindiBhattianData';
import { StaffFilterState, filterStaffMembers } from '../utils/eduLogic';

const ROLE_TABS: Array<'All' | StaffRoleCategory> = [
  'All',
  'Principal & Vice Principal',
  'Department Teachers',
  'Admin & Lab Staff',
];

function getInitials(name: string): string {
  const cleaned = name
    .replace(/^(Dr\.|Prof\.|Engr\.|Ustad|Ms\.|Hafiz)\s+/i, '')
    .trim();
  const parts = cleaned.split(/\s+/);
  if (parts.length >= 2) {
    return `${parts[0][0]}${parts[1][0]}`.toUpperCase();
  }
  return cleaned.slice(0, 2).toUpperCase();
}

const StaffPortrait: React.FC<{ member: StaffMember }> = ({ member }) => {
  const [imgError, setImgError] = useState(false);

  if (member.photoUrl && !imgError) {
    return (
      <div className="relative h-20 w-20 shrink-0 overflow-hidden rounded-xl border border-stone-200 bg-stone-100">
        <img
          src={member.photoUrl}
          alt={member.photoAlt ?? `${member.name} portrait`}
          referrerPolicy="no-referrer"
          onError={() => setImgError(true)}
          className="h-full w-full object-cover object-top"
        />
      </div>
    );
  }

  return (
    <div
      aria-hidden="true"
      className="flex h-20 w-20 shrink-0 flex-col items-center justify-center rounded-xl border border-stone-200 bg-gradient-to-br from-[#064E3B] to-[#022C22] text-white"
    >
      <span className="font-display text-xl font-semibold tracking-tight text-amber-200">
        {getInitials(member.name)}
      </span>
      <span className="mt-0.5 font-mono text-[9px] uppercase tracking-wider text-emerald-100">
        {member.roleCategory === 'Principal & Vice Principal'
          ? 'Leadership'
          : member.roleCategory === 'Department Teachers'
            ? 'Faculty'
            : 'Staff'}
      </span>
    </div>
  );
};

export const FacultyStaffDirectory: React.FC = () => {
  const [filters, setFilters] = useState<StaffFilterState>({
    institutionId: 'All',
    roleCategory: 'All',
    department: 'All',
    searchQuery: '',
  });

  const departmentOptions = useMemo(() => {
    const unique = Array.from(new Set(STAFF_DIRECTORY.map((m) => m.department)));
    return ['All', ...unique];
  }, []);

  const filteredMembers = useMemo(() => {
    const list = filterStaffMembers(STAFF_DIRECTORY, filters);
    if (filters.institutionId === 'All' && filters.searchQuery.trim() === '') {
      return [...list].sort((a, b) => {
        const aHasPhoto = a.photoUrl ? 0 : 1;
        const bHasPhoto = b.photoUrl ? 0 : 1;
        return aHasPhoto - bHasPhoto;
      });
    }
    return list;
  }, [filters]);

  const hasActiveFilters =
    filters.institutionId !== 'All' ||
    filters.roleCategory !== 'All' ||
    filters.department !== 'All' ||
    filters.searchQuery.trim() !== '';

  const resetFilters = () =>
    setFilters({
      institutionId: 'All',
      roleCategory: 'All',
      department: 'All',
      searchQuery: '',
    });

  return (
    <section id="faculty" className="border-b border-stone-200 bg-[#F8FAF8] py-14 sm:py-16">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="text-xs font-medium text-[#B45309]">
              02. Campus Leadership, Faculty &amp; Staff
            </p>
            <h2 className="mt-1 font-display text-3xl font-semibold tracking-tight text-stone-900 balance-text">
              Principals, Vice Principals, Department Teachers &amp; Staff
            </h2>
            <p className="mt-2 max-w-2xl text-sm leading-relaxed text-stone-600">
              Browse campus leadership, subject heads, TEVTA trade instructors, and administrative
              &amp; lab staff across all five Pindi Bhattian colleges and departments.
            </p>
          </div>

          <p className="font-mono text-xs text-stone-600 tabular-nums shrink-0" data-testid="staff-count">
            Showing {filteredMembers.length} of {STAFF_DIRECTORY.length} profiles
          </p>
        </div>

        <div className="mt-7 space-y-4 rounded-xl border border-stone-200 bg-white p-4 sm:p-5">
          <div
            role="tablist"
            aria-label="Filter by staff role"
            className="grid grid-cols-2 gap-1.5 rounded-lg border border-stone-200 bg-[#F8FAF8] p-1.5 sm:inline-flex sm:flex-wrap sm:items-center"
          >
            {ROLE_TABS.map((role) => {
              const active = filters.roleCategory === role;
              return (
                <button
                  key={role}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setFilters((prev) => ({ ...prev, roleCategory: role }))}
                  className={`rounded-md px-2.5 py-2 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 min-h-[38px] text-center focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#064E3B] sm:px-3.5 ${
                    active
                      ? 'bg-[#064E3B] text-white'
                      : 'text-stone-700 hover:bg-white hover:text-stone-900'
                  }`}
                >
                  {role === 'All'
                    ? 'All Roles'
                    : role === 'Principal & Vice Principal'
                      ? 'Principal & VP'
                      : role}
                </button>
              );
            })}
          </div>

          <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
            <div>
              <label htmlFor="staff-campus-filter" className="block text-xs font-semibold text-stone-700">
                College / Institute
              </label>
              <select
                id="staff-campus-filter"
                value={filters.institutionId}
                onChange={(e) =>
                  setFilters((prev) => ({ ...prev, institutionId: e.target.value }))
                }
                className="mt-1.5 w-full rounded-lg border border-stone-300 bg-white px-3 py-2 text-sm text-stone-900 focus:border-[#064E3B] focus:outline-none min-h-[42px]"
              >
                <option value="All">All Pindi Bhattian Campuses</option>
                {INSTITUTIONS.map((inst) => (
                  <option key={inst.id} value={inst.id}>
                    {inst.shortName}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label htmlFor="staff-dept-filter" className="block text-xs font-semibold text-stone-700">
                Department
              </label>
              <select
                id="staff-dept-filter"
                value={filters.department}
                onChange={(e) =>
                  setFilters((prev) => ({ ...prev, department: e.target.value }))
                }
                className="mt-1.5 w-full rounded-lg border border-stone-300 bg-white px-3 py-2 text-sm text-stone-900 focus:border-[#064E3B] focus:outline-none min-h-[42px]"
              >
                {departmentOptions.map((dept) => (
                  <option key={dept} value={dept}>
                    {dept === 'All' ? 'All Departments' : dept}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label htmlFor="staff-search" className="block text-xs font-semibold text-stone-700">
                Search Name or Subject
              </label>
              <div className="relative mt-1.5">
                <Search
                  aria-hidden="true"
                  className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-stone-500"
                />
                <input
                  id="staff-search"
                  type="search"
                  value={filters.searchQuery}
                  onChange={(e) =>
                    setFilters((prev) => ({ ...prev, searchQuery: e.target.value }))
                  }
                  placeholder="Principal, Solar, Physics, Staff..."
                  className="w-full rounded-lg border border-stone-300 bg-white py-2 pl-9 pr-3 text-sm text-stone-900 placeholder:text-stone-500 focus:border-[#064E3B] focus:outline-none min-h-[42px]"
                />
              </div>
            </div>
          </div>

          {hasActiveFilters && (
            <div className="flex flex-wrap items-center justify-between gap-2 border-t border-stone-100 pt-3">
              <p className="text-xs text-stone-600">
                Filtered view · {filteredMembers.length} matching staff or faculty profiles
              </p>
              <button
                type="button"
                onClick={resetFilters}
                className="inline-flex items-center gap-1.5 rounded-md border border-stone-300 bg-white px-3 py-1.5 text-xs font-semibold text-stone-700 hover:bg-stone-50 whitespace-nowrap min-h-[36px]"
              >
                <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                Reset Faculty Filters
              </button>
            </div>
          )}
        </div>

        {filteredMembers.length === 0 ? (
          <div className="mt-8 rounded-xl border border-stone-200 bg-white p-10 text-center">
            <h3 className="font-display text-xl font-semibold text-stone-900">
              No faculty or staff profiles matched these filters
            </h3>
            <p className="mt-2 text-sm text-stone-600">
              Reset the campus, role, or department filter to view all Pindi Bhattian profiles.
            </p>
            <button
              type="button"
              onClick={resetFilters}
              className="mt-4 rounded-lg bg-[#064E3B] px-4 py-2 text-xs font-semibold text-white hover:bg-[#047857] min-h-[40px]"
            >
              Show All Faculty &amp; Staff
            </button>
          </div>
        ) : (
          <div className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
            {filteredMembers.map((member) => (
              <article
                key={member.id}
                data-testid={`staff-card-${member.id}`}
                className="flex flex-col justify-between rounded-xl border border-stone-200 bg-white p-5"
              >
                <div>
                  <div className="flex items-start gap-4">
                    <StaffPortrait member={member} />
                    <div className="min-w-0 flex-1">
                      <p className="text-xs font-semibold text-[#064E3B]">
                        {member.roleCategory}
                      </p>
                      <h3 className="mt-0.5 font-display text-lg font-semibold leading-snug text-stone-900">
                        {member.name}
                      </h3>
                      <p className="mt-0.5 text-xs font-medium text-[#B45309]">
                        {member.roleTitle}
                      </p>
                    </div>
                  </div>

                  <p className="mt-4 text-xs leading-relaxed text-stone-600">
                    {member.experienceNote}
                  </p>
                </div>

                <dl className="mt-4 space-y-1.5 border-t border-stone-100 pt-3.5 text-xs">
                  <div className="flex items-baseline justify-between gap-3">
                    <dt className="text-stone-500">Campus</dt>
                    <dd className="text-right font-semibold text-stone-900">
                      {member.institutionShortName}
                    </dd>
                  </div>
                  <div className="flex items-baseline justify-between gap-3">
                    <dt className="text-stone-500">Department</dt>
                    <dd className="text-right font-medium text-stone-800">{member.department}</dd>
                  </div>
                  <div className="flex items-baseline justify-between gap-3">
                    <dt className="text-stone-500">Qualification</dt>
                    <dd className="text-right text-stone-700">{member.qualification}</dd>
                  </div>
                  <div className="flex items-baseline justify-between gap-3">
                    <dt className="text-stone-500">Office Hours</dt>
                    <dd className="text-right font-mono text-[11px] text-stone-700 tabular-nums">
                      {member.officeHours}
                    </dd>
                  </div>
                </dl>
              </article>
            ))}
          </div>
        )}
      </div>
    </section>
  );
};
