import React, { useState } from 'react';
import { Menu, X } from 'lucide-react';

interface HeaderProps {
  onNavigateSection: (sectionId: string) => void;
}

const NAV_LINKS = [
  { label: 'Directory', target: 'directory' },
  { label: 'Faculty', target: 'faculty' },
  { label: 'Degrees', target: 'degrees' },
  { label: 'Compare', target: 'compare' },
  { label: 'Campuses', target: 'campuses' },
];

export const Header: React.FC<HeaderProps> = ({ onNavigateSection }) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleLinkClick = (target: string) => {
    setMobileMenuOpen(false);
    onNavigateSection(target);
  };

  return (
    <header className="sticky top-0 z-40 border-b border-stone-200 bg-[#F8FAF8]/95 backdrop-blur-sm">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-8 px-4 py-3.5 sm:px-6">
        <a
          href="#top"
          onClick={(e) => {
            e.preventDefault();
            handleLinkClick('top');
          }}
          className="font-display text-lg font-semibold tracking-tight text-[#064E3B] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#064E3B]"
        >
          Pindi Bhattian EduGuide
        </a>

        <nav aria-label="Primary Navigation" className="hidden md:flex items-center gap-6 text-sm font-medium text-stone-700">
          {NAV_LINKS.map((link) => (
            <a
              key={link.target}
              href={`#${link.target}`}
              onClick={(e) => {
                e.preventDefault();
                handleLinkClick(link.target);
              }}
              className="whitespace-nowrap shrink-0 py-1 hover:text-[#064E3B] hover:underline underline-offset-4 transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#064E3B]"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={() => handleLinkClick('admissions')}
            className="hidden sm:inline-flex items-center justify-center rounded-lg bg-[#064E3B] px-4 py-2 text-xs font-semibold text-white hover:bg-[#047857] transition-colors whitespace-nowrap shrink-0 min-h-[40px] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#064E3B]"
          >
            Admission Guide
          </button>

          <button
            type="button"
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileMenuOpen}
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            className="inline-flex md:hidden items-center justify-center rounded-lg border border-stone-200 bg-white p-2 text-stone-800 hover:bg-stone-50 min-h-[44px] min-w-[44px] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#064E3B]"
          >
            {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {mobileMenuOpen && (
        <nav
          aria-label="Mobile Navigation"
          className="md:hidden border-t border-stone-200 bg-white px-4 py-3 space-y-1"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.target}
              href={`#${link.target}`}
              onClick={(e) => {
                e.preventDefault();
                handleLinkClick(link.target);
              }}
              className="block rounded-md px-3 py-2.5 text-sm font-medium text-stone-800 hover:bg-stone-50 hover:text-[#064E3B]"
            >
              {link.label}
            </a>
          ))}
          <button
            type="button"
            onClick={() => handleLinkClick('admissions')}
            className="mt-2 w-full rounded-lg bg-[#064E3B] px-4 py-2.5 text-sm font-semibold text-white hover:bg-[#047857] min-h-[44px]"
          >
            Admission Guide
          </button>
        </nav>
      )}
    </header>
  );
};
