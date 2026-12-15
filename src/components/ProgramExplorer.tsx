import React, { useMemo, useState } from 'react';
import { Search } from 'lucide-react';
import { PROGRAMS, ProgramTrackTab } from '../data/pindiBhattianData';
import { filterPrograms } from '../utils/eduLogic';

const PROGRAM_TABS: ProgramTrackTab[] = [
  'All',
  'Intermediate',
  'Technical & DAE',
  'ADP & BS Degrees',
];

export const ProgramExplorer: React.FC = () => {
  const [activeTab, setActiveTab] = useState<ProgramTrackTab>('All');
  const [searchQuery, setSearchQuery] = useState('');

  const visiblePrograms = useMemo(
    () => filterPrograms(PROGRAMS, activeTab, searchQuery),
    [activeTab, searchQuery],
  );

  return (
    <section id="degrees" className="border-b border-stone-200 bg-white py-14 sm:py-16">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="text-xs font-medium text-[#B45309]">
              03. Program &amp; Degree Explorer
            </p>
            <h2 className="mt-1 font-display text-3xl font-semibold tracking-tight text-stone-900 balance-text">
              Compare FSc, ICS, TEVTA Trades, ADP &amp; BS Pathways
            </h2>
            <p className="mt-2 max-w-2xl text-sm leading-relaxed text-stone-600">
              Review duration, Matric or Intermediate eligibility, Morning/Evening shifts, and
              board or university affiliation across Pindi Bhattian institutions.
            </p>
          </div>

          <p className="font-mono text-xs text-stone-600 tabular-nums shrink-0" data-testid="program-count">
            {visiblePrograms.length} programs listed
          </p>
        </div>

        <div className="mt-7 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div
            role="tablist"
            aria-label="Program track categories"
            className="flex flex-wrap items-center gap-1.5 rounded-lg border border-stone-200 bg-white p-1.5 w-fit max-w-full"
          >
            {PROGRAM_TABS.map((tab) => {
              const selected = activeTab === tab;
              return (
                <button
                  key={tab}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  onClick={() => setActiveTab(tab)}
                  className={`rounded-md px-3.5 py-2 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 min-h-[38px] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#064E3B] ${
                    selected
                      ? 'bg-[#064E3B] text-white'
                      : 'text-stone-700 hover:bg-stone-100 hover:text-stone-900'
                  }`}
                >
                  {tab}
                </button>
              );
            })}
          </div>

          <div className="relative w-full max-w-xs">
            <Search
              aria-hidden="true"
              className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-stone-500"
            />
            <label htmlFor="program-search" className="sr-only">
              Search degree or technical program
            </label>
            <input
              id="program-search"
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Filter by title, PBTE, BISE, PU..."
              className="w-full rounded-lg border border-stone-300 bg-white py-2 pl-9 pr-3 text-sm text-stone-900 placeholder:text-stone-500 focus:border-[#064E3B] focus:outline-none min-h-[42px]"
            />
          </div>
        </div>

        {visiblePrograms.length === 0 ? (
          <div className="mt-6 rounded-xl border border-stone-200 bg-white p-8 text-center">
            <p className="text-sm font-medium text-stone-800">
              No programs matched “{searchQuery}” in {activeTab}.
            </p>
            <button
              type="button"
              onClick={() => {
                setActiveTab('All');
                setSearchQuery('');
              }}
              className="mt-3 rounded-lg border border-stone-300 bg-white px-4 py-2 text-xs font-semibold text-stone-800 hover:bg-stone-50 min-h-[38px]"
            >
              Show All Programs
            </button>
          </div>
        ) : (
          <>
            <div className="mt-6 hidden overflow-x-auto rounded-xl border border-stone-200 bg-white md:block">
              <table className="w-full border-collapse text-left text-sm">
                <thead>
                  <tr className="border-b border-stone-200 bg-stone-50 text-xs font-semibold text-stone-700">
                    <th scope="col" className="px-4 py-3.5">
                      Program / Trade
                    </th>
                    <th scope="col" className="px-4 py-3.5">
                      Duration
                    </th>
                    <th scope="col" className="px-4 py-3.5">
                      Eligibility
                    </th>
                    <th scope="col" className="px-4 py-3.5">
                      Shift
                    </th>
                    <th scope="col" className="px-4 py-3.5">
                      Board / University
                    </th>
                    <th scope="col" className="px-4 py-3.5">
                      Campuses Offering
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-stone-100">
                  {visiblePrograms.map((prog) => (
                    <tr key={prog.id} className="hover:bg-stone-50/70 transition-colors">
                      <td className="px-4 py-4 align-top">
                        <p className="font-semibold text-stone-900">{prog.title}</p>
                        <p className="mt-0.5 text-xs text-stone-600">{prog.careerPath}</p>
                      </td>
                      <td className="px-4 py-4 align-top font-mono text-xs font-medium text-stone-800 tabular-nums whitespace-nowrap">
                        {prog.duration}
                      </td>
                      <td className="px-4 py-4 align-top text-xs text-stone-700">
                        {prog.eligibility}
                      </td>
                      <td className="px-4 py-4 align-top text-xs font-medium text-stone-800 whitespace-nowrap">
                        {prog.shift}
                      </td>
                      <td className="px-4 py-4 align-top text-xs text-[#064E3B] font-medium">
                        {prog.affiliation}
                      </td>
                      <td className="px-4 py-4 align-top text-xs text-stone-700">
                        {prog.offeredBy.join(' · ')}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className="mt-6 space-y-3 md:hidden">
              {visiblePrograms.map((prog) => (
                <article
                  key={prog.id}
                  className="rounded-xl border border-stone-200 bg-white p-4 space-y-2.5"
                >
                  <div>
                    <p className="text-xs font-medium text-[#064E3B]">
                      {prog.track} · {prog.affiliation}
                    </p>
                    <h3 className="mt-1 font-display text-lg font-semibold text-stone-900">
                      {prog.title}
                    </h3>
                  </div>
                  <dl className="grid grid-cols-2 gap-2 border-t border-stone-100 pt-2.5 text-xs">
                    <div>
                      <dt className="text-stone-500">Duration</dt>
                      <dd className="font-mono font-medium text-stone-900 tabular-nums">
                        {prog.duration}
                      </dd>
                    </div>
                    <div>
                      <dt className="text-stone-500">Shift</dt>
                      <dd className="font-medium text-stone-900">{prog.shift}</dd>
                    </div>
                    <div className="col-span-2">
                      <dt className="text-stone-500">Eligibility</dt>
                      <dd className="text-stone-800">{prog.eligibility}</dd>
                    </div>
                    <div className="col-span-2">
                      <dt className="text-stone-500">Offered By</dt>
                      <dd className="text-stone-800">{prog.offeredBy.join(' · ')}</dd>
                    </div>
                  </dl>
                </article>
              ))}
            </div>
          </>
        )}
      </div>
    </section>
  );
};
