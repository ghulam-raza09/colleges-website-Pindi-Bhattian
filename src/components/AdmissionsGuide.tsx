import React, { useMemo, useState } from 'react';
import { CheckCircle2 } from 'lucide-react';
import {
  ADMISSION_TIMELINE,
  CHECKLIST_DOCUMENTS,
  INSTITUTIONS,
  PROGRAMS,
} from '../data/pindiBhattianData';
import {
  InquiryFormInput,
  calculateMeritAssessment,
  validateInquiryForm,
} from '../utils/eduLogic';

export interface SubmittedInquiry extends InquiryFormInput {
  submittedAt: string;
  institutionName: string;
}

interface AdmissionsGuideProps {
  checkedDocs: string[];
  onToggleDoc: (docId: string) => void;
  selectedInstitutionForInquiry: string;
  onSelectInstitutionForInquiry: (institutionId: string) => void;
  recentInquiries: SubmittedInquiry[];
  onAddInquiry: (inquiry: SubmittedInquiry) => void;
}

export const AdmissionsGuide: React.FC<AdmissionsGuideProps> = ({
  checkedDocs,
  onToggleDoc,
  selectedInstitutionForInquiry,
  onSelectInstitutionForInquiry,
  recentInquiries,
  onAddInquiry,
}) => {
  const [obtainedMarks, setObtainedMarks] = useState('935');
  const [totalMarks, setTotalMarks] = useState('1100');

  const [studentName, setStudentName] = useState('');
  const [phone, setPhone] = useState('');
  const [preferredProgram, setPreferredProgram] = useState('FSc Pre-Medical');
  const [villageOrRoute, setVillageOrRoute] = useState('');
  const [formErrors, setFormErrors] = useState<Partial<Record<keyof InquiryFormInput, string>>>({});
  const [confirmationMessage, setConfirmationMessage] = useState<string | null>(null);

  const meritEvaluation = useMemo(() => {
    const obtained = Number(obtainedMarks);
    const total = Number(totalMarks);
    return calculateMeritAssessment(obtained, total);
  }, [obtainedMarks, totalMarks]);

  const handleInquirySubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const payload: InquiryFormInput = {
      studentName,
      phone,
      institutionId: selectedInstitutionForInquiry,
      preferredProgram,
      villageOrRoute,
    };

    const validation = validateInquiryForm(payload);
    if (!validation.valid) {
      setFormErrors(validation.errors);
      setConfirmationMessage(null);
      return;
    }

    setFormErrors({});
    const targetInst = INSTITUTIONS.find((i) => i.id === selectedInstitutionForInquiry);
    const entry: SubmittedInquiry = {
      ...payload,
      institutionName: targetInst ? targetInst.shortName : 'Selected Campus',
      submittedAt: new Date().toLocaleDateString('en-PK', {
        month: 'short',
        day: 'numeric',
        year: 'numeric',
      }),
    };

    onAddInquiry(entry);
    setConfirmationMessage(
      `Callback request saved for ${studentName.trim()} (${entry.institutionName} · ${preferredProgram}).`,
    );
    setStudentName('');
    setPhone('');
    setVillageOrRoute('');
  };

  return (
    <section id="admissions" className="border-b border-stone-200 bg-white py-14 sm:py-16">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div>
          <p className="text-xs font-medium text-[#B45309]">
            05. Admissions &amp; Scholarship Guide
          </p>
          <h2 className="mt-1 font-display text-3xl font-semibold tracking-tight text-stone-900 balance-text">
            Timeline, Merit Estimator &amp; Callback Inquiry
          </h2>
          <p className="mt-2 max-w-2xl text-sm leading-relaxed text-stone-600">
            Check your Matric percentage against local scholarship slabs, prepare required BISE /
            TEVTA documents, and request a prospectus or admission callback.
          </p>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {ADMISSION_TIMELINE.map((step) => (
            <article
              key={step.stepNumber}
              className="rounded-xl border border-stone-200 bg-white p-5"
            >
              <div className="flex items-baseline justify-between gap-2">
                <span className="font-mono text-xs font-semibold text-[#064E3B] tabular-nums">
                  {step.stepNumber}.
                </span>
                <span className="text-xs font-medium text-stone-500">{step.windowLabel}</span>
              </div>
              <h3 className="mt-2 font-display text-lg font-semibold text-stone-900">
                {step.title}
              </h3>
              <p className="mt-2 text-xs leading-relaxed text-stone-600">{step.description}</p>
            </article>
          ))}
        </div>

        <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-12">
          <div className="space-y-6 lg:col-span-6">
            <div className="rounded-xl border border-stone-200 bg-white p-5 sm:p-6">
              <h3 className="font-display text-xl font-semibold text-stone-900">
                Matric Marks Merit &amp; Scholarship Estimator
              </h3>
              <p className="mt-1 text-xs text-stone-600">
                Enter your BISE Matric obtained and total marks (1100 or 1200) to preview eligibility.
              </p>

              <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
                <div>
                  <label htmlFor="matric-obtained" className="block text-xs font-semibold text-stone-700">
                    Obtained Marks
                  </label>
                  <input
                    id="matric-obtained"
                    type="number"
                    min={0}
                    max={1200}
                    value={obtainedMarks}
                    onChange={(e) => setObtainedMarks(e.target.value)}
                    className="mt-1.5 w-full rounded-lg border border-stone-300 bg-white px-3 py-2 font-mono text-sm text-stone-900 tabular-nums focus:border-[#064E3B] focus:outline-none min-h-[42px]"
                  />
                </div>
                <div>
                  <label htmlFor="matric-total" className="block text-xs font-semibold text-stone-700">
                    Total Marks
                  </label>
                  <select
                    id="matric-total"
                    value={totalMarks}
                    onChange={(e) => setTotalMarks(e.target.value)}
                    className="mt-1.5 w-full rounded-lg border border-stone-300 bg-white px-3 py-2 font-mono text-sm text-stone-900 tabular-nums focus:border-[#064E3B] focus:outline-none min-h-[42px]"
                  >
                    <option value="1200">1200 (Current BISE Pattern)</option>
                    <option value="1100">1100 (Standard BISE Pattern)</option>
                    <option value="1050">1050</option>
                  </select>
                </div>
              </div>

              {!meritEvaluation.ok ? (
                <p role="alert" className="mt-4 rounded-lg border border-red-200 bg-red-50 px-3.5 py-2.5 text-xs font-medium text-red-800">
                  {meritEvaluation.error}
                </p>
              ) : (
                <div className="mt-4 space-y-3 rounded-lg border border-stone-200 bg-[#F8FAF8] p-4" data-testid="merit-output">
                  <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-stone-200 pb-2.5">
                    <span className="text-xs font-semibold text-stone-600">
                      Estimated Percentage
                    </span>
                    <div className="flex items-baseline gap-2.5">
                      <span className="font-mono text-2xl font-semibold text-[#064E3B] tabular-nums">
                        {meritEvaluation.result.percentage.toFixed(2)}%
                      </span>
                      <span className="text-xs font-semibold text-[#B45309]">
                        {meritEvaluation.result.bandLabel}
                      </span>
                    </div>
                  </div>
                  <dl className="space-y-2 text-xs text-stone-700">
                    <div>
                      <dt className="font-semibold text-stone-900">Punjab College (PGC):</dt>
                      <dd>{meritEvaluation.result.punjabGuidance}</dd>
                    </div>
                    <div>
                      <dt className="font-semibold text-stone-900">Superior College:</dt>
                      <dd>{meritEvaluation.result.superiorGuidance}</dd>
                    </div>
                    <div>
                      <dt className="font-semibold text-stone-900">Govt. Degree Colleges:</dt>
                      <dd>{meritEvaluation.result.govtGuidance}</dd>
                    </div>
                    <div>
                      <dt className="font-semibold text-stone-900">TEVTA Pindi Bhattian:</dt>
                      <dd>{meritEvaluation.result.tevtaGuidance}</dd>
                    </div>
                  </dl>
                </div>
              )}
            </div>

            <div className="rounded-xl border border-stone-200 bg-white p-5 sm:p-6">
              <div className="flex items-baseline justify-between gap-3">
                <h3 className="font-display text-xl font-semibold text-stone-900">
                  Required Documents Checklist
                </h3>
                <span className="font-mono text-xs text-stone-600 tabular-nums">
                  {checkedDocs.length}/{CHECKLIST_DOCUMENTS.length} ready
                </span>
              </div>
              <p className="mt-1 text-xs text-stone-600">
                Keep this admission folder ready when visiting campuses in Pindi Bhattian.
              </p>

              <ul className="mt-4 divide-y divide-stone-100">
                {CHECKLIST_DOCUMENTS.map((doc) => {
                  const checked = checkedDocs.includes(doc.id);
                  return (
                    <li key={doc.id} className="py-3 first:pt-0 last:pb-0">
                      <label className="flex cursor-pointer items-start gap-3">
                        <input
                          type="checkbox"
                          checked={checked}
                          onChange={() => onToggleDoc(doc.id)}
                          className="mt-0.5 h-4 w-4 rounded border-stone-300 text-[#064E3B] focus:ring-[#064E3B]"
                        />
                        <div>
                          <span
                            className={`block text-xs font-semibold ${
                              checked ? 'line-through text-stone-400' : 'text-stone-900'
                            }`}
                          >
                            {doc.label}
                          </span>
                          <span className="block text-xs text-stone-600">{doc.detail}</span>
                        </div>
                      </label>
                    </li>
                  );
                })}
              </ul>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="rounded-xl border border-stone-200 bg-white p-5 sm:p-6">
              <h3 className="font-display text-xl font-semibold text-stone-900">
                Request Prospectus or Admission Callback
              </h3>
              <p className="mt-1 text-xs text-stone-600">
                Submit your target campus, program, and feeder route to prepare a campus inquiry
                slip.
              </p>

              <form onSubmit={handleInquirySubmit} noValidate className="mt-5 space-y-4">
                <div>
                  <label htmlFor="inquiry-name" className="block text-xs font-semibold text-stone-700">
                    Student Full Name
                  </label>
                  <input
                    id="inquiry-name"
                    type="text"
                    value={studentName}
                    onChange={(e) => setStudentName(e.target.value)}
                    placeholder="e.g. Ayesha Bibi / Hamza Tariq"
                    className="mt-1.5 w-full rounded-lg border border-stone-300 bg-white px-3 py-2 text-sm text-stone-900 focus:border-[#064E3B] focus:outline-none min-h-[42px]"
                  />
                  {formErrors.studentName && (
                    <p role="alert" className="mt-1 text-xs text-red-700">
                      {formErrors.studentName}
                    </p>
                  )}
                </div>

                <div>
                  <label htmlFor="inquiry-phone" className="block text-xs font-semibold text-stone-700">
                    Mobile / WhatsApp Number
                  </label>
                  <input
                    id="inquiry-phone"
                    type="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="e.g. 0300-1234567"
                    className="mt-1.5 w-full rounded-lg border border-stone-300 bg-white px-3 py-2 font-mono text-sm text-stone-900 focus:border-[#064E3B] focus:outline-none min-h-[42px]"
                  />
                  {formErrors.phone && (
                    <p role="alert" className="mt-1 text-xs text-red-700">
                      {formErrors.phone}
                    </p>
                  )}
                </div>

                <div>
                  <label htmlFor="inquiry-campus" className="block text-xs font-semibold text-stone-700">
                    Target Institution
                  </label>
                  <select
                    id="inquiry-campus"
                    value={selectedInstitutionForInquiry}
                    onChange={(e) => onSelectInstitutionForInquiry(e.target.value)}
                    className="mt-1.5 w-full rounded-lg border border-stone-300 bg-white px-3 py-2 text-sm text-stone-900 focus:border-[#064E3B] focus:outline-none min-h-[42px]"
                  >
                    {INSTITUTIONS.map((inst) => (
                      <option key={inst.id} value={inst.id}>
                        {inst.shortName}
                      </option>
                    ))}
                  </select>
                  {formErrors.institutionId && (
                    <p role="alert" className="mt-1 text-xs text-red-700">
                      {formErrors.institutionId}
                    </p>
                  )}
                </div>

                <div>
                  <label htmlFor="inquiry-program" className="block text-xs font-semibold text-stone-700">
                    Preferred Program or TEVTA Trade
                  </label>
                  <select
                    id="inquiry-program"
                    value={preferredProgram}
                    onChange={(e) => setPreferredProgram(e.target.value)}
                    className="mt-1.5 w-full rounded-lg border border-stone-300 bg-white px-3 py-2 text-sm text-stone-900 focus:border-[#064E3B] focus:outline-none min-h-[42px]"
                  >
                    {PROGRAMS.map((prog) => (
                      <option key={prog.id} value={prog.title}>
                        {prog.title}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label htmlFor="inquiry-route" className="block text-xs font-semibold text-stone-700">
                    Town / Village Bus Stop (Optional)
                  </label>
                  <input
                    id="inquiry-route"
                    type="text"
                    value={villageOrRoute}
                    onChange={(e) => setVillageOrRoute(e.target.value)}
                    placeholder="e.g. Sukheki, Jalalpur Bhattian, Kot Sarwar"
                    className="mt-1.5 w-full rounded-lg border border-stone-300 bg-white px-3 py-2 text-sm text-stone-900 focus:border-[#064E3B] focus:outline-none min-h-[42px]"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full rounded-lg bg-[#064E3B] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#047857] transition-colors min-h-[44px]"
                >
                  Save Prospectus &amp; Callback Request
                </button>
              </form>

              {confirmationMessage && (
                <div
                  role="status"
                  className="mt-4 flex items-start gap-2.5 rounded-lg border border-emerald-200 bg-emerald-50 p-3.5 text-xs text-[#064E3B]"
                >
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
                  <p className="font-medium">{confirmationMessage}</p>
                </div>
              )}

              {recentInquiries.length > 0 && (
                <div className="mt-5 border-t border-stone-200 pt-4">
                  <h4 className="text-xs font-semibold text-stone-700">
                    Saved Callback Slips ({recentInquiries.length})
                  </h4>
                  <ul className="mt-2 space-y-2 text-xs text-stone-700">
                    {recentInquiries.slice(0, 3).map((item, idx) => (
                      <li
                        key={`${item.phone}-${idx}`}
                        className="rounded-lg border border-stone-200 bg-[#F8FAF8] px-3 py-2"
                      >
                        <span className="font-semibold text-stone-900">{item.studentName}</span> ·{' '}
                        {item.institutionName} ({item.preferredProgram}) —{' '}
                        <span className="font-mono">{item.submittedAt}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
