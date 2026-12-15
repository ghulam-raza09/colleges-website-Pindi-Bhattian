import React, { useState } from 'react';
import { INSTITUTIONS, Institution } from '../data/pindiBhattianData';

interface CampusMapDirectoryProps {
  onSelectInstitution: (institution: Institution) => void;
}

export const CampusMapDirectory: React.FC<CampusMapDirectoryProps> = ({
  onSelectInstitution,
}) => {
  const [activeCampusId, setActiveCampusId] = useState<string>(INSTITUTIONS[0].id);

  const activeCampus =
    INSTITUTIONS.find((inst) => inst.id === activeCampusId) ?? INSTITUTIONS[0];

  return (
    <section id="campuses" className="bg-[#F8FAF8] py-14 sm:py-16">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div>
          <p className="text-xs font-medium text-[#B45309]">
            06. Campus Map &amp; Contact Directory
          </p>
          <h2 className="mt-1 font-display text-3xl font-semibold tracking-tight text-stone-900 balance-text">
            Pindi Bhattian Road Corridors &amp; Campus Offices
          </h2>
          <p className="mt-2 max-w-2xl text-sm leading-relaxed text-stone-600">
            Select any campus pin along Sargodha Road, Lahore Road, Bypass, or College Road to
            check landmarks, phone/WhatsApp slots, and visiting hours.
          </p>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-stretch">
          <div className="flex flex-col justify-between rounded-xl border border-stone-200 bg-[#F8FAF8] p-4 sm:p-5 lg:col-span-7">
            <div>
              <div className="flex flex-wrap items-center justify-between gap-2 pb-3">
                <p className="text-xs font-semibold text-stone-800">
                  Interactive Tehsil Corridor Schematic
                </p>
                <span className="font-mono text-xs text-stone-500">
                  M-2 · Sargodha Rd · Lahore Rd
                </span>
              </div>

              <div className="relative overflow-hidden rounded-lg border border-stone-200 bg-white">
                <svg
                  viewBox="0 0 680 340"
                  role="img"
                  aria-label="Schematic corridor map of Pindi Bhattian colleges along M-2 Motorway, Sargodha Road, Hafizabad Road, and Lahore Road"
                  className="h-auto w-full block"
                >
                  <rect width="680" height="340" fill="#FBFDFB" />

                  <g stroke="#E7ECE7" strokeWidth="1">
                    <line x1="0" y1="85" x2="680" y2="85" />
                    <line x1="0" y1="170" x2="680" y2="170" />
                    <line x1="0" y1="255" x2="680" y2="255" />
                    <line x1="170" y1="0" x2="170" y2="340" />
                    <line x1="340" y1="0" x2="340" y2="340" />
                    <line x1="510" y1="0" x2="510" y2="340" />
                  </g>

                  {/* M-2 Motorway vertical-diagonal */}
                  <path
                    d="M 145 20 L 185 320"
                    stroke="#CBD5E1"
                    strokeWidth="12"
                    fill="none"
                    strokeLinecap="round"
                  />
                  <path
                    d="M 145 20 L 185 320"
                    stroke="#64748B"
                    strokeWidth="2"
                    strokeDasharray="6 6"
                    fill="none"
                  />

                  {/* Sargodha Road -> City Center -> Lahore Road */}
                  <path
                    d="M 40 165 Q 240 175 340 205 T 640 265"
                    stroke="#E2E8F0"
                    strokeWidth="14"
                    fill="none"
                    strokeLinecap="round"
                  />
                  <path
                    d="M 40 165 Q 240 175 340 205 T 640 265"
                    stroke="#94A3B8"
                    strokeWidth="1.5"
                    fill="none"
                  />

                  {/* Bypass / Hafizabad Road */}
                  <path
                    d="M 162 128 Q 335 92 495 160 L 635 80"
                    stroke="#E2E8F0"
                    strokeWidth="10"
                    fill="none"
                    strokeLinecap="round"
                  />

                  {/* City Center Tehsil Road */}
                  <path
                    d="M 335 120 L 325 290"
                    stroke="#E2E8F0"
                    strokeWidth="8"
                    fill="none"
                    strokeLinecap="round"
                  />

                  {/* Road & Feeder Labels */}
                  <text x="26" y="150" fontSize="10" fill="#475569" fontFamily="monospace">
                    ← To Sargodha
                  </text>
                  <text x="195" y="45" fontSize="10" fill="#475569" fontFamily="monospace">
                    M-2 Motorway (Kot Sarwar / Interchange)
                  </text>
                  <text x="480" y="72" fontSize="10" fill="#475569" fontFamily="monospace">
                    To Hafizabad / Jalalpur →
                  </text>
                  <text x="506" y="308" fontSize="10" fill="#475569" fontFamily="monospace">
                    To Sukheki / Lahore →
                  </text>
                  <text x="242" y="320" fontSize="10" fill="#64748B" fontFamily="monospace">
                    Tehsil Complex &amp; City Center
                  </text>

                  {/* Campus Pins */}
                  {INSTITUTIONS.map((inst, index) => {
                    const isSelected = inst.id === activeCampus.id;
                    const mapLabels: Record<string, string> = {
                      'tevta-pb': 'TEVTA Institute',
                      'punjab-pb': 'Punjab College',
                      'superior-pb': 'Superior College',
                      'govt-grad-boys': 'Govt. Boys College',
                      'govt-women-pb': 'Govt. Women College',
                    };
                    const pinLabel = mapLabels[inst.id] ?? inst.shortName;
                    return (
                      <g
                        key={inst.id}
                        transform={`translate(${inst.mapCoords.x}, ${inst.mapCoords.y})`}
                        onClick={() => setActiveCampusId(inst.id)}
                        className="cursor-pointer"
                      >
                        {isSelected && (
                          <circle r="20" fill="#064E3B" fillOpacity="0.14" />
                        )}
                        <circle
                          r={isSelected ? 13 : 11}
                          fill={isSelected ? '#064E3B' : '#FFFFFF'}
                          stroke={isSelected ? '#B45309' : '#064E3B'}
                          strokeWidth="2.5"
                        />
                        <text
                          textAnchor="middle"
                          dy="4"
                          fontSize="10"
                          fontWeight="700"
                          fontFamily="monospace"
                          fill={isSelected ? '#FFFFFF' : '#064E3B'}
                        >
                          {index + 1}
                        </text>
                        <rect
                          x="-66"
                          y="16"
                          width="132"
                          height="19"
                          rx="4"
                          fill={isSelected ? '#064E3B' : '#FFFFFF'}
                          stroke="#D6D3D1"
                          strokeWidth="1"
                        />
                        <text
                          y="29"
                          textAnchor="middle"
                          fontSize="9.5"
                          fontWeight="600"
                          fill={isSelected ? '#FFFFFF' : '#1C1917'}
                        >
                          {pinLabel}
                        </text>
                      </g>
                    );
                  })}
                </svg>
              </div>
            </div>

            <div className="mt-4 flex flex-wrap gap-2">
              {INSTITUTIONS.map((inst, idx) => {
                const selected = inst.id === activeCampus.id;
                return (
                  <button
                    key={inst.id}
                    type="button"
                    onClick={() => setActiveCampusId(inst.id)}
                    aria-pressed={selected}
                    className={`rounded-md border px-3 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap min-h-[36px] ${
                      selected
                        ? 'border-[#064E3B] bg-[#064E3B] text-white'
                        : 'border-stone-300 bg-white text-stone-700 hover:bg-stone-50'
                    }`}
                  >
                    {idx + 1}. {inst.shortName}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="flex flex-col justify-between rounded-xl border border-stone-200 bg-white p-5 sm:p-6 lg:col-span-5">
            <div>
              <p className="text-xs font-medium text-[#064E3B]">
                {activeCampus.corridorZone} · {activeCampus.category}
              </p>
              <h3 className="mt-1.5 font-display text-2xl font-semibold text-stone-900">
                {activeCampus.name}
              </h3>

              <dl className="mt-5 divide-y divide-stone-100 border-y border-stone-100 text-sm">
                <div className="py-3">
                  <dt className="text-xs font-semibold text-stone-500">Address Landmark</dt>
                  <dd className="mt-1 font-medium text-stone-900">{activeCampus.landmark}</dd>
                </div>
                <div className="py-3">
                  <dt className="text-xs font-semibold text-stone-500">Admission Office Phone</dt>
                  <dd className="mt-1 font-mono text-stone-900 tabular-nums">{activeCampus.phone}</dd>
                </div>
                <div className="py-3">
                  <dt className="text-xs font-semibold text-stone-500">WhatsApp Desk Slot</dt>
                  <dd className="mt-1 font-mono text-stone-900 tabular-nums">
                    {activeCampus.whatsapp}
                  </dd>
                </div>
                <div className="py-3">
                  <dt className="text-xs font-semibold text-stone-500">Visiting Hours</dt>
                  <dd className="mt-1 text-stone-800">{activeCampus.visitingHours}</dd>
                </div>
                <div className="py-3">
                  <dt className="text-xs font-semibold text-stone-500">Feeder Bus Routes</dt>
                  <dd className="mt-1 text-xs text-stone-700">
                    {activeCampus.transportRoutes.join(' · ')}
                  </dd>
                </div>
              </dl>
            </div>

            <div className="mt-6">
              <button
                type="button"
                onClick={() => onSelectInstitution(activeCampus)}
                className="w-full rounded-lg bg-[#064E3B] px-4 py-2.5 text-sm font-semibold text-white hover:bg-[#047857] transition-colors min-h-[44px]"
              >
                Open Full Campus Prospectus
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
