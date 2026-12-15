import React from 'react';
import { Trash2, X } from 'lucide-react';
import { INSTITUTIONS, Institution } from '../data/pindiBhattianData';

interface ComparisonToolProps {
  compareIds: string[];
  onToggleCompare: (institutionId: string) => void;
  onSelectPreset: (ids: string[]) => void;
  onClearCompare: () => void;
  onNavigateDirectory: () => void;
}

export const ComparisonTool: React.FC<ComparisonToolProps> = ({
  compareIds,
  onToggleCompare,
  onSelectPreset,
  onClearCompare,
  onNavigateDirectory,
}) => {
  const selectedInstitutions: Institution[] = compareIds
    .map((id) => INSTITUTIONS.find((item) => item.id === id))
    .filter((item): item is Institution => Boolean(item));

  const unselectedInstitutions = INSTITUTIONS.filter((inst) => !compareIds.includes(inst.id));

  return (
    <section id="compare" className="border-b border-stone-200 bg-[#F8FAF8] py-14 sm:py-16">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="text-xs font-medium text-[#B45309]">
              04. Side-by-Side Comparison
            </p>
            <h2 className="mt-1 font-display text-3xl font-semibold tracking-tight text-stone-900 balance-text">
              Compare Up to 3 Pindi Bhattian Campuses
            </h2>
            <p className="mt-2 max-w-2xl text-sm leading-relaxed text-stone-600">
              Evaluate fee structures, scholarships, Sukheki/Jalalpur/Kot Sarwar transport routes,
              and lab facilities side by side before visiting an admission office.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => onSelectPreset(['tevta-pb', 'punjab-pb', 'superior-pb'])}
              className="rounded-lg border border-stone-300 bg-white px-3 py-2 text-xs font-semibold text-stone-800 hover:bg-stone-50 whitespace-nowrap min-h-[38px]"
            >
              TEVTA vs Punjab vs Superior
            </button>
            <button
              type="button"
              onClick={() => onSelectPreset(['punjab-pb', 'govt-grad-boys', 'govt-women-pb'])}
              className="rounded-lg border border-stone-300 bg-white px-3 py-2 text-xs font-semibold text-stone-800 hover:bg-stone-50 whitespace-nowrap min-h-[38px]"
            >
              Private vs Govt. Degree
            </button>
            {selectedInstitutions.length > 0 && (
              <button
                type="button"
                onClick={onClearCompare}
                aria-label="Clear all compared colleges"
                className="inline-flex items-center gap-1.5 rounded-lg border border-stone-300 bg-white px-3 py-2 text-xs font-semibold text-stone-700 hover:bg-stone-50 whitespace-nowrap min-h-[38px]"
              >
                <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                Clear
              </button>
            )}
          </div>
        </div>

        <div className="mt-5 flex flex-wrap items-center gap-2">
          <span className="text-xs font-semibold text-stone-600">
            Selected ({selectedInstitutions.length}/3):
          </span>
          {selectedInstitutions.map((inst) => (
            <button
              key={inst.id}
              type="button"
              onClick={() => onToggleCompare(inst.id)}
              aria-label={`Remove ${inst.shortName} from comparison`}
              className="inline-flex items-center gap-1.5 rounded-md border border-[#064E3B]/30 bg-emerald-50 px-3 py-1.5 text-xs font-semibold text-[#064E3B] hover:bg-emerald-100 whitespace-nowrap min-h-[36px]"
            >
              <span>{inst.shortName}</span>
              <X className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
          ))}

          {selectedInstitutions.length < 3 && unselectedInstitutions.length > 0 && (
            <div className="flex items-center gap-2">
              <label htmlFor="quick-add-compare" className="sr-only">
                Add another campus to compare
              </label>
              <select
                id="quick-add-compare"
                value=""
                onChange={(e) => {
                  if (e.target.value) onToggleCompare(e.target.value);
                }}
                className="rounded-md border border-stone-300 bg-white px-3 py-1.5 text-xs font-medium text-stone-800 focus:border-[#064E3B] focus:outline-none min-h-[36px]"
              >
                <option value="">+ Add campus to compare...</option>
                {unselectedInstitutions.map((inst) => (
                  <option key={inst.id} value={inst.id}>
                    {inst.shortName}
                  </option>
                ))}
              </select>
            </div>
          )}
        </div>

        {selectedInstitutions.length === 0 ? (
          <div className="mt-6 rounded-xl border border-stone-200 bg-[#F8FAF8] p-8 text-center">
            <h3 className="font-display text-xl font-semibold text-stone-900">
              No institutions selected for comparison
            </h3>
            <p className="mt-2 text-sm text-stone-600">
              Use the preset buttons above or click Compare on any campus card in the directory.
            </p>
            <button
              type="button"
              onClick={onNavigateDirectory}
              className="mt-4 rounded-lg bg-[#064E3B] px-4 py-2 text-xs font-semibold text-white hover:bg-[#047857] min-h-[40px]"
            >
              Browse Campus Directory
            </button>
          </div>
        ) : (
          <div className="mt-6 overflow-x-auto rounded-xl border border-stone-200 bg-white" data-testid="comparison-table-wrap">
            <table className="w-full min-w-[680px] border-collapse text-left text-sm">
              <thead>
                <tr className="border-b border-stone-200 bg-[#F8FAF8]">
                  <th scope="col" className="w-44 px-4 py-4 text-xs font-semibold text-stone-600">
                    Comparison Criteria
                  </th>
                  {selectedInstitutions.map((inst) => (
                    <th key={inst.id} scope="col" className="px-4 py-4 align-top">
                      <p className="text-xs font-medium text-[#064E3B]">{inst.category}</p>
                      <p className="mt-0.5 font-display text-base font-semibold text-stone-900">
                        {inst.shortName}
                      </p>
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-stone-100 text-xs">
                <tr>
                  <th scope="row" className="px-4 py-3.5 font-semibold text-stone-700 align-top">
                    Programs Offered
                  </th>
                  {selectedInstitutions.map((inst) => (
                    <td key={inst.id} className="px-4 py-3.5 align-top text-stone-700">
                      <ul className="space-y-1">
                        {inst.programsOffered.map((p) => (
                          <li key={p}>• {p}</li>
                        ))}
                      </ul>
                    </td>
                  ))}
                </tr>
                <tr>
                  <th scope="row" className="px-4 py-3.5 font-semibold text-stone-700 align-top">
                    Fee Range &amp; Policy
                  </th>
                  {selectedInstitutions.map((inst) => (
                    <td key={inst.id} className="px-4 py-3.5 align-top">
                      <p className="font-mono font-medium text-stone-900 tabular-nums">
                        {inst.feeRange}
                      </p>
                      <p className="mt-1 text-stone-600">{inst.feeAnnualNote}</p>
                    </td>
                  ))}
                </tr>
                <tr>
                  <th scope="row" className="px-4 py-3.5 font-semibold text-stone-700 align-top">
                    Scholarships &amp; Aid
                  </th>
                  {selectedInstitutions.map((inst) => (
                    <td key={inst.id} className="px-4 py-3.5 align-top text-stone-700">
                      {inst.scholarships.join(' · ')}
                    </td>
                  ))}
                </tr>
                <tr>
                  <th scope="row" className="px-4 py-3.5 font-semibold text-stone-700 align-top">
                    Transport Routes
                  </th>
                  {selectedInstitutions.map((inst) => (
                    <td key={inst.id} className="px-4 py-3.5 align-top text-stone-700">
                      {inst.transportRoutes.join(', ')}
                    </td>
                  ))}
                </tr>
                <tr>
                  <th scope="row" className="px-4 py-3.5 font-semibold text-stone-700 align-top">
                    Labs &amp; Library
                  </th>
                  {selectedInstitutions.map((inst) => (
                    <td key={inst.id} className="px-4 py-3.5 align-top text-stone-700">
                      <ul className="space-y-1">
                        {inst.facilities.map((fac) => (
                          <li key={fac}>• {fac}</li>
                        ))}
                      </ul>
                    </td>
                  ))}
                </tr>
                <tr>
                  <th scope="row" className="px-4 py-3.5 font-semibold text-stone-700 align-top">
                    Affiliation &amp; Wing
                  </th>
                  {selectedInstitutions.map((inst) => (
                    <td key={inst.id} className="px-4 py-3.5 align-top text-stone-700">
                      <p className="font-medium text-stone-900">{inst.affiliation}</p>
                      <p className="mt-1 text-stone-600">{inst.genderWing}</p>
                    </td>
                  ))}
                </tr>
              </tbody>
            </table>
          </div>
        )}
      </div>
    </section>
  );
};
