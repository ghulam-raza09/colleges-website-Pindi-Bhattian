import React, { useState } from 'react';
import { ArrowRight, Search } from 'lucide-react';
import { HERO_CAMPUS_IMAGE, QuickHeroCategory } from '../data/pindiBhattianData';

interface HeroSectionProps {
  quickHero: QuickHeroCategory;
  searchQuery: string;
  onQuickHeroChange: (value: QuickHeroCategory) => void;
  onSearchChange: (value: string) => void;
  onNavigateSection: (sectionId: string) => void;
}

const HERO_QUICK_OPTIONS: QuickHeroCategory[] = ['All', 'Degree', 'Intermediate', 'Technical / TEVTA'];

export const HeroSection: React.FC<HeroSectionProps> = ({
  quickHero,
  searchQuery,
  onQuickHeroChange,
  onSearchChange,
  onNavigateSection,
}) => {
  const [heroImageError, setHeroImageError] = useState(false);

  const handleQuickSelect = (option: QuickHeroCategory) => {
    onQuickHeroChange(option);
    onNavigateSection('directory');
  };

  return (
    <section id="top" className="border-b border-stone-200 bg-[#F8FAF8]">
      <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 lg:py-14">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-stretch">
          <div className="flex flex-col justify-between lg:col-span-7">
            <div>
              <p className="text-xs font-medium tracking-wide text-[#064E3B]">
                Tehsil Pindi Bhattian · District Hafizabad · M-2 &amp; Sukheki Corridor
              </p>

              <h1 className="mt-3 font-display text-[clamp(2.25rem,4vw,3.5rem)] font-semibold leading-[1.1] tracking-tight text-stone-900 balance-text">
                Higher Education, Degrees &amp; Technical Skills in Pindi Bhattian
              </h1>

              <p className="mt-4 max-w-2xl text-base leading-relaxed text-stone-700">
                Compare TEVTA vocational diplomas, Punjab College and Superior College campuses, and
                public Government Graduate &amp; Associate Degree Colleges—built for students and families
                across Pindi Bhattian, Sukheki, Jalalpur Bhattian, and Kot Sarwar.
              </p>

              <div className="mt-6 space-y-4">
                <div className="grid grid-cols-2 gap-1.5 rounded-lg border border-stone-200 bg-white p-1.5 sm:inline-flex sm:flex-wrap sm:items-center">
                  {HERO_QUICK_OPTIONS.map((option) => {
                    const active = quickHero === option;
                    return (
                      <button
                        key={option}
                        type="button"
                        onClick={() => handleQuickSelect(option)}
                        aria-pressed={active}
                        className={`rounded-md px-3 py-2 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 min-h-[38px] text-center focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#064E3B] ${
                          active
                            ? 'bg-[#064E3B] text-white'
                            : 'text-stone-700 hover:bg-stone-100 hover:text-stone-900'
                        }`}
                      >
                        {option}
                      </button>
                    );
                  })}
                </div>

                <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
                  <div className="relative flex-1 max-w-md">
                    <Search
                      aria-hidden="true"
                      className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-stone-500"
                    />
                    <label htmlFor="hero-search" className="sr-only">
                      Search colleges, degrees, TEVTA trades, or bus routes
                    </label>
                    <input
                      id="hero-search"
                      type="search"
                      value={searchQuery}
                      onChange={(e) => onSearchChange(e.target.value)}
                      placeholder="Search FSc, Solar PV, TEVTA, Sukheki route..."
                      className="w-full rounded-lg border border-stone-300 bg-white py-2.5 pl-10 pr-4 text-sm text-stone-900 placeholder:text-stone-500 focus:border-[#064E3B] focus:outline-none focus:ring-2 focus:ring-[#064E3B]/20 min-h-[44px]"
                    />
                  </div>

                  <button
                    type="button"
                    onClick={() => onNavigateSection('compare')}
                    className="inline-flex items-center justify-center gap-2 rounded-lg bg-[#B45309] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#92400E] transition-colors whitespace-nowrap shrink-0 min-h-[44px] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B45309]"
                  >
                    Compare Colleges
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </button>
                </div>

                <div className="flex flex-wrap items-center gap-5 pt-1 text-sm font-medium text-[#064E3B]">
                  <a
                    href="#degrees"
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigateSection('degrees');
                    }}
                    className="underline underline-offset-4 hover:text-[#047857] whitespace-nowrap shrink-0"
                  >
                    Explore Degrees &amp; DAE
                  </a>
                  <span aria-hidden="true" className="text-stone-300">
                    /
                  </span>
                  <a
                    href="#admissions"
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigateSection('admissions');
                    }}
                    className="underline underline-offset-4 hover:text-[#047857] whitespace-nowrap shrink-0"
                  >
                    Matric Merit Calculator
                  </a>
                </div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="relative h-64 sm:h-80 lg:h-full min-h-[300px] overflow-hidden rounded-xl border border-stone-200 bg-stone-100">
              {!heroImageError ? (
                <img
                  src={HERO_CAMPUS_IMAGE}
                  alt="College courtyard and academic arches representing higher education in Punjab"
                  referrerPolicy="no-referrer"
                  onError={() => setHeroImageError(true)}
                  className="h-full w-full object-cover"
                />
              ) : (
                <div className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-[#064E3B] to-[#022C22] p-6 text-center text-white">
                  <p className="font-display text-2xl font-semibold">Pindi Bhattian Academic Corridor</p>
                  <p className="mt-2 text-sm text-emerald-100">
                    Sargodha Road · Lahore Road · College Road
                  </p>
                </div>
              )}
              <div className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/80 via-black/35 to-transparent p-5 text-white">
                <p className="text-xs font-medium text-amber-200">
                  Academic &amp; Technical Hub
                </p>
                <p className="mt-0.5 text-sm font-medium">
                  Serving Pindi Bhattian City, M-2 Interchange &amp; 40+ surrounding villages
                </p>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-4 border-t border-stone-200 pt-6 sm:grid-cols-2 lg:grid-cols-4">
          <div className="rounded-lg border border-stone-200 bg-white px-4 py-3.5">
            <p className="text-xs text-stone-600">Featured Institutions</p>
            <p className="mt-1 font-mono text-base font-medium text-stone-900 tabular-nums whitespace-nowrap">
              5 Campuses
            </p>
            <p className="mt-0.5 text-xs text-stone-600">TEVTA, PGC, Superior &amp; Govt.</p>
          </div>
          <div className="rounded-lg border border-stone-200 bg-white px-4 py-3.5">
            <p className="text-xs text-stone-600">Boards &amp; Universities</p>
            <p className="mt-1 font-mono text-base font-medium text-stone-900 tabular-nums whitespace-nowrap">
              BISE · PBTE · PU
            </p>
            <p className="mt-0.5 text-xs text-stone-600">Gujranwala, Lahore &amp; UOS</p>
          </div>
          <div className="rounded-lg border border-stone-200 bg-white px-4 py-3.5">
            <p className="text-xs text-stone-600">Scholarships &amp; Aid</p>
            <p className="mt-1 font-mono text-base font-medium text-stone-900 tabular-nums whitespace-nowrap">
              PEEF · Ehsaas
            </p>
            <p className="mt-0.5 text-xs text-stone-600">TEVTA stipends &amp; merit waivers</p>
          </div>
          <div className="rounded-lg border border-stone-200 bg-white px-4 py-3.5">
            <p className="text-xs text-stone-600">Tehsil Bus Coverage</p>
            <p className="mt-1 font-mono text-base font-medium text-stone-900 tabular-nums whitespace-nowrap">
              Sukheki – Kot Sarwar
            </p>
            <p className="mt-0.5 text-xs text-stone-600">Plus Jalalpur Bhattian &amp; M-2</p>
          </div>
        </div>
      </div>
    </section>
  );
};
