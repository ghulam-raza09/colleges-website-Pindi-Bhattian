import React, { useEffect } from 'react';
import { X } from 'lucide-react';
import { Institution, STAFF_DIRECTORY } from '../data/pindiBhattianData';

interface InstitutionModalProps {
  institution: Institution | null;
  onClose: () => void;
  onRequestCallback: (institutionId: string) => void;
}

export const InstitutionModal: React.FC<InstitutionModalProps> = ({
  institution,
  onClose,
  onRequestCallback,
}) => {
  useEffect(() => {
    if (!institution) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [institution, onClose]);

  if (!institution) return null;

  const campusStaff = STAFF_DIRECTORY.filter((m) => m.institutionId === institution.id);

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="institution-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4"
      onClick={onClose}
    >
      <div
        className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-xl border border-stone-200 bg-white p-6 shadow-xl sm:p-7"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4 border-b border-stone-200 pb-4">
          <div>
            <p className="text-xs font-medium text-[#064E3B]">
              {institution.category} · {institution.genderWing} · {institution.affiliation}
            </p>
            <h2
              id="institution-modal-title"
              className="mt-1.5 font-display text-2xl font-semibold text-stone-900"
            >
              {institution.name}
            </h2>
            <p className="mt-1 text-xs text-stone-500">{institution.urduLabel}</p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close campus prospectus modal"
            className="rounded-lg border border-stone-200 p-2 text-stone-600 hover:bg-stone-100 hover:text-stone-900 min-h-[40px] min-w-[40px] flex items-center justify-center"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="mt-5 space-y-5 text-sm text-stone-700">
          <p className="leading-relaxed">{institution.summary}</p>

          <div className="grid grid-cols-1 gap-4 rounded-lg border border-stone-200 bg-[#F8FAF8] p-4 sm:grid-cols-2">
            <div>
              <p className="text-xs font-semibold text-stone-500">Annual / Term Fee Range</p>
              <p className="mt-1 font-mono text-sm font-medium text-stone-900 tabular-nums">
                {institution.feeRange}
              </p>
              <p className="mt-0.5 text-xs text-stone-600">{institution.feeAnnualNote}</p>
            </div>
            <div>
              <p className="text-xs font-semibold text-stone-500">Landmark &amp; Visiting Hours</p>
              <p className="mt-1 text-sm font-medium text-stone-900">{institution.landmark}</p>
              <p className="mt-0.5 text-xs text-stone-600">{institution.visitingHours}</p>
            </div>
          </div>

          {campusStaff.length > 0 && (
            <div>
              <h3 className="font-display text-base font-semibold text-stone-900">
                Principal, Vice Principal, Faculty &amp; Staff
              </h3>
              <div className="mt-2.5 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                {campusStaff.map((member) => (
                  <div
                    key={member.id}
                    className="flex items-center gap-3 rounded-lg border border-stone-200 bg-[#F8FAF8] p-2.5"
                  >
                    {member.photoUrl ? (
                      <img
                        src={member.photoUrl}
                        alt={member.photoAlt ?? member.name}
                        referrerPolicy="no-referrer"
                        className="h-11 w-11 shrink-0 rounded-lg border border-stone-200 object-cover object-top"
                      />
                    ) : (
                      <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-[#064E3B] font-display text-xs font-semibold text-amber-200">
                        {member.name
                          .replace(/^(Dr\.|Prof\.|Engr\.|Ustad|Ms\.|Hafiz)\s+/i, '')
                          .split(/\s+/)
                          .slice(0, 2)
                          .map((p) => p[0])
                          .join('')
                          .toUpperCase()}
                      </div>
                    )}
                    <div className="min-w-0">
                      <p className="truncate text-xs font-semibold text-stone-900">{member.name}</p>
                      <p className="truncate text-[11px] font-medium text-[#064E3B]">
                        {member.roleTitle}
                      </p>
                      <p className="truncate text-[11px] text-stone-600">{member.department}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          <div>
            <h3 className="font-display text-base font-semibold text-stone-900">
              Programs &amp; Trades Offered
            </h3>
            <ul className="mt-2 grid grid-cols-1 gap-1.5 sm:grid-cols-2">
              {institution.programsOffered.map((prog) => (
                <li key={prog} className="text-xs text-stone-700">
                  • {prog}
                </li>
              ))}
            </ul>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <h3 className="font-display text-base font-semibold text-stone-900">
                Labs &amp; Campus Facilities
              </h3>
              <ul className="mt-2 space-y-1 text-xs text-stone-700">
                {institution.facilities.map((fac) => (
                  <li key={fac}>• {fac}</li>
                ))}
              </ul>
            </div>
            <div>
              <h3 className="font-display text-base font-semibold text-stone-900">
                Transport &amp; Scholarships
              </h3>
              <p className="mt-2 text-xs text-stone-700">
                <span className="font-semibold text-stone-900">Routes:</span>{' '}
                {institution.transportRoutes.join(', ')}
              </p>
              <p className="mt-1.5 text-xs text-stone-700">
                <span className="font-semibold text-stone-900">Aid:</span>{' '}
                {institution.scholarships.join(', ')}
              </p>
            </div>
          </div>

          <p className="rounded-lg border border-stone-200 bg-white px-4 py-3 text-xs text-stone-700">
            <span className="font-semibold text-[#064E3B]">Outcomes &amp; Placements:</span>{' '}
            {institution.placementOrResultNote}
          </p>
        </div>

        <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-stone-200 pt-4">
          <div className="text-xs text-stone-600">
            Phone: <span className="font-mono text-stone-900">{institution.phone}</span> · WhatsApp:{' '}
            <span className="font-mono text-stone-900">{institution.whatsapp}</span>
          </div>
          <button
            type="button"
            onClick={() => onRequestCallback(institution.id)}
            className="rounded-lg bg-[#B45309] px-4 py-2 text-xs font-semibold text-white hover:bg-[#92400E] whitespace-nowrap min-h-[40px]"
          >
            Request Admission Callback
          </button>
        </div>
      </div>
    </div>
  );
};
