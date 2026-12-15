import React from 'react';

interface FooterProps {
  onNavigateSection: (sectionId: string) => void;
}

export const Footer: React.FC<FooterProps> = ({ onNavigateSection }) => {
  return (
    <footer className="border-t border-stone-200 bg-white py-10 text-xs text-stone-600">
      <div className="mx-auto flex max-w-6xl flex-col gap-6 px-4 sm:px-6 md:flex-row md:items-center md:justify-between">
        <div>
          <p className="font-display text-base font-semibold text-[#064E3B]">
            Pindi Bhattian EduGuide
          </p>
          <p className="mt-1 max-w-md leading-relaxed">
            Regional higher education and vocational training portal for Tehsil Pindi Bhattian,
            District Hafizabad. Verify exact admission dates and fee vouchers directly with each
            campus office.
          </p>
        </div>

        <nav aria-label="Footer Navigation" className="flex flex-wrap items-center gap-5 font-medium text-stone-700">
          <a
            href="#directory"
            onClick={(e) => {
              e.preventDefault();
              onNavigateSection('directory');
            }}
            className="hover:text-[#064E3B] whitespace-nowrap"
          >
            Directory
          </a>
          <a
            href="#faculty"
            onClick={(e) => {
              e.preventDefault();
              onNavigateSection('faculty');
            }}
            className="hover:text-[#064E3B] whitespace-nowrap"
          >
            Faculty
          </a>
          <a
            href="#degrees"
            onClick={(e) => {
              e.preventDefault();
              onNavigateSection('degrees');
            }}
            className="hover:text-[#064E3B] whitespace-nowrap"
          >
            Degrees
          </a>
          <a
            href="#compare"
            onClick={(e) => {
              e.preventDefault();
              onNavigateSection('compare');
            }}
            className="hover:text-[#064E3B] whitespace-nowrap"
          >
            Compare
          </a>
          <a
            href="#admissions"
            onClick={(e) => {
              e.preventDefault();
              onNavigateSection('admissions');
            }}
            className="hover:text-[#064E3B] whitespace-nowrap"
          >
            Admissions
          </a>
          <a
            href="#campuses"
            onClick={(e) => {
              e.preventDefault();
              onNavigateSection('campuses');
            }}
            className="hover:text-[#064E3B] whitespace-nowrap"
          >
            Campuses
          </a>
        </nav>
      </div>
    </footer>
  );
};
