import React, { useState } from 'react';
import { ArrowUpRight, Check, Plus, RotateCcw } from 'lucide-react';
import {
  GenderWing,
  Institution,
  InstitutionCategory,
  ProgramLevel,
} from '../data/pindiBhattianData';
import { InstitutionFilterState } from '../utils/eduLogic';

interface InstitutionDirectoryProps {
  institutions: Institution[];
  totalCount: number;
  filters: InstitutionFilterState;
  compareIds: string[];
  compareLimitMessage: string | null;
  onUpdateFilters: (patch: Partial<InstitutionFilterState>) => void;
  onResetFilters: () => void;
  onSelectInstitution: (institution: Institution) => void;
  onToggleCompare: (institutionId: string) => void;
}

const CATEGORIES: Array<'All' | InstitutionCategory> = [
  'All',
  'Technical / Vocational',
  'Private Group',
  'Public Degree',
];

const GENDER_WINGS: Array<'All' | GenderWing> = ['All', 'Separate Wings', 'Boys', 'Girls'];

const PROGRAM_LEVELS: Array<'All' | ProgramLevel> = [
  'All',
  'Intermediate',
  'DAE / Diploma',
  'ADP',
  'BS Degree',
];

const InstitutionVisual: React.FC<{ institution: Institution }> = ({ institution }) => {
  const [imgFailed, setImgFailed] = useState(false);

  if (institution.imageUrl && !imgFailed) {
    return (
      <div className="relative aspect-[4/3] w-full overflow-hidden rounded-lg border border-stone-200 bg-stone-100">
        <img
          src={institution.imageUrl}
          alt={institution.imageAlt}
          referrerPolicy="no-referrer"
          onError={() => setImgFailed(true)}
          className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.02]"
        />
      </div>
    );
  }

  return (
    <div className="relative flex aspect-[4/3] w-full flex-col justify-between overflow-hidden rounded-lg border border-stone-200 bg-gradient-to-br from-[#064E3B] via-[#065F46] to-[#022C22] p-5 text-white">
      <div className="flex items-start justify-between">
        <span className="font-mono text-xs text-amber-200">HED PUNJAB · BISE GRW</span>
        <svg
          aria-hidden="true"
          viewBox="0 0 48 48"
          className="h-9 w-9 text-amber-300/90"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.6"
        >
          <path d="M8 38h32M12 38V20l12-8 12 8v18M18 38v-9h12v9M24 12V7" />
          <circle cx="24" cy="21" r="2.5" />
        </svg>
      </div>
      <div>
        <p className="text-xs text-emerald-100">{institution.urduLabel}</p>
        <p className="mt-1 font-display text-lg font-semibold leading-snug">
          {institution.shortName}
        </p>
        <p className="mt-1 text-xs text-emerald-100/90">{institution.corridorZone}</p>
      </div>
    </div>
  );
};

export const InstitutionDirectory: React.FC<InstitutionDirectoryProps> = ({
  institutions,
  totalCount,
  filters,
  compareIds,
  compareLimitMessage,
  onUpdateFilters,
  onResetFilters,
  onSelectInstitution,
  onToggleCompare,
}) => {
  const hasActiveFilters =
    filters.category !== 'All' ||
    filters.genderWing !== 'All' ||
    filters.programLevel !== 'All' ||
    filters.quickHero !== 'All' ||
    filters.searchQuery.trim() !== '';

  return (
    <section id="directory" className="border-b border-stone-200 bg-white py-14 sm:py-16">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="text-xs font-medium text-[#B45309]">
              01. Institution Directory
            </p>
            <h2 className="mt-1 font-display text-3xl font-semibold tracking-tight text-stone-900 balance-text">
              Colleges &amp; Technical Institutes in Pindi Bhattian
            </h2>
            <p className="mt-2 max-w-2xl text-sm leading-relaxed text-stone-600">
              Filter by institution sector, campus wing, or qualification track—from TEVTA workshops
              to private Intermediate campuses and public degree colleges.
            </p>
          </div>

          <p className="font-mono text-xs text-stone-600 tabular-nums shrink-0" data-testid="directory-count">
            Showing {institutions.length} of {totalCount} campuses
          </p>
        </div>

        <div className="mt-7 rounded-xl border border-stone-200 bg-[#F8FAF8] p-4 sm:p-5">
          <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
            <div>
              <label htmlFor="filter-category" className="block text-xs font-semibold text-stone-700">
                Institution Category
              </label>
              <select
                id="filter-category"
                value={filters.category}
                onChange={(e) =>
                  onUpdateFilters({
                    category: e.target.value as InstitutionFilterState['category'],
                  })
                }
                className="mt-1.5 w-full rounded-lg border border-stone-300 bg-white px-3 py-2 text-sm text-stone-900 focus:border-[#064E3B] focus:outline-none min-h-[42px]"
              >
                {CATEGORIES.map((cat) => (
                  <option key={cat} value={cat}>
                    {cat === 'All' ? 'All Categories' : cat}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label htmlFor="filter-wing" className="block text-xs font-semibold text-stone-700">
                Campus Wing
              </label>
              <select
                id="filter-wing"
                value={filters.genderWing}
                onChange={(e) =>
                  onUpdateFilters({
                    genderWing: e.target.value as InstitutionFilterState['genderWing'],
                  })
                }
                className="mt-1.5 w-full rounded-lg border border-stone-300 bg-white px-3 py-2 text-sm text-stone-900 focus:border-[#064E3B] focus:outline-none min-h-[42px]"
              >
                {GENDER_WINGS.map((wing) => (
                  <option key={wing} value={wing}>
                    {wing === 'All' ? 'All Wings (Boys / Girls)' : wing}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label htmlFor="filter-level" className="block text-xs font-semibold text-stone-700">
                Program Level
              </label>
              <select
                id="filter-level"
                value={filters.programLevel}
                onChange={(e) =>
                  onUpdateFilters({
                    programLevel: e.target.value as InstitutionFilterState['programLevel'],
                  })
                }
                className="mt-1.5 w-full rounded-lg border border-stone-300 bg-white px-3 py-2 text-sm text-stone-900 focus:border-[#064E3B] focus:outline-none min-h-[42px]"
              >
                {PROGRAM_LEVELS.map((lvl) => (
                  <option key={lvl} value={lvl}>
                    {lvl === 'All' ? 'All Program Levels' : lvl}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {(hasActiveFilters || compareLimitMessage) && (
            <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-stone-200 pt-3">
              {compareLimitMessage ? (
                <p role="status" className="text-xs font-medium text-[#B45309]">
                  {compareLimitMessage}
                </p>
              ) : (
                <p className="text-xs text-stone-600">
                  Active filter: <span className="font-medium text-stone-900">{filters.quickHero}</span>
                  {filters.searchQuery.trim() ? ` · "${filters.searchQuery.trim()}"` : ''}
                </p>
              )}

              {hasActiveFilters && (
                <button
                  type="button"
                  onClick={onResetFilters}
                  className="inline-flex items-center gap-1.5 rounded-md border border-stone-300 bg-white px-3 py-1.5 text-xs font-semibold text-stone-700 hover:bg-stone-50 whitespace-nowrap shrink-0 min-h-[36px]"
                >
                  <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                  Reset Filters
                </button>
              )}
            </div>
          )}
        </div>

        {institutions.length === 0 ? (
          <div className="mt-8 rounded-xl border border-stone-200 bg-[#F8FAF8] p-10 text-center">
            <h3 className="font-display text-xl font-semibold text-stone-900">
              No matching Pindi Bhattian campuses found
            </h3>
            <p className="mt-2 text-sm text-stone-600">
              Try clearing your search keyword or switching program level and wing filters.
            </p>
            <button
              type="button"
              onClick={onResetFilters}
              className="mt-5 inline-flex items-center gap-2 rounded-lg bg-[#064E3B] px-4 py-2 text-sm font-semibold text-white hover:bg-[#047857] min-h-[42px]"
            >
              Show All 5 Campuses
            </button>
          </div>
        ) : (
          <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {institutions.map((inst) => {
              const isCompared = compareIds.includes(inst.id);
              return (
                <article
                  key={inst.id}
                  data-testid={`institution-card-${inst.id}`}
                  className="group flex flex-col justify-between rounded-xl border border-stone-200 bg-white p-5 transition-colors hover:border-stone-300"
                >
                  <div>
                    <InstitutionVisual institution={inst} />

                    <div className="mt-4 flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-stone-600">
                      <span className="font-semibold text-[#064E3B]">{inst.category}</span>
                      <span aria-hidden="true">·</span>
                      <span>{inst.genderWing}</span>
                      <span aria-hidden="true">·</span>
                      <span>{inst.corridorZone}</span>
                    </div>

                    <h3 className="mt-2 font-display text-xl font-semibold leading-snug text-stone-900">
                      {inst.name}
                    </h3>

                    <p className="mt-2 text-sm leading-relaxed text-stone-600">
                      {inst.summary}
                    </p>

                    <dl className="mt-4 space-y-2 border-t border-stone-100 pt-3.5 text-xs">
                      <div className="flex items-baseline justify-between gap-3">
                        <dt className="text-stone-500">Tracks</dt>
                        <dd className="text-right font-medium text-stone-900">
                          {inst.programLevels.join(' / ')}
                        </dd>
                      </div>
                      <div className="flex items-baseline justify-between gap-3">
                        <dt className="text-stone-500">Fee Estimate</dt>
                        <dd className="text-right font-mono font-medium text-stone-900 tabular-nums">
                          {inst.feeRange}
                        </dd>
                      </div>
                      <div className="flex items-baseline justify-between gap-3">
                        <dt className="text-stone-500">Affiliation</dt>
                        <dd className="text-right font-medium text-stone-800">{inst.affiliation}</dd>
                      </div>
                    </dl>
                  </div>

                  <div className="mt-5 flex items-center gap-2.5 border-t border-stone-100 pt-4">
                    <button
                      type="button"
                      onClick={() => onSelectInstitution(inst)}
                      className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-lg bg-[#064E3B] px-3.5 py-2 text-xs font-semibold text-white hover:bg-[#047857] transition-colors whitespace-nowrap min-h-[40px] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#064E3B]"
                    >
                      View Prospectus
                      <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </button>

                    <button
                      type="button"
                      onClick={() => onToggleCompare(inst.id)}
                      aria-pressed={isCompared}
                      aria-label={
                        isCompared
                          ? `Remove ${inst.shortName} from comparison`
                          : `Add ${inst.shortName} to comparison`
                      }
                      className={`inline-flex items-center justify-center gap-1.5 rounded-lg border px-3.5 py-2 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 min-h-[40px] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#064E3B] ${
                        isCompared
                          ? 'border-[#064E3B] bg-emerald-50 text-[#064E3B]'
                          : 'border-stone-300 bg-white text-stone-800 hover:bg-stone-50'
                      }`}
                    >
                      {isCompared ? (
                        <>
                          <Check className="h-3.5 w-3.5" aria-hidden="true" />
                          Selected
                        </>
                      ) : (
                        <>
                          <Plus className="h-3.5 w-3.5" aria-hidden="true" />
                          Compare
                        </>
                      )}
                    </button>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
};
