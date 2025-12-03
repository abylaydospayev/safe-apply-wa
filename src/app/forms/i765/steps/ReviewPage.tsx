import React, { useState } from 'react';
import { ActionBar } from '@/components/layout/ActionBar';

interface ReviewPageProps {
  // TODO: replace `any` with concrete I765 data interface
  formData: any;
  onEdit: (step: number) => void;
  onDownload: () => void;
  isGenerating: boolean;
}

/**
 * Final review step before generating the I-765 PDF.
 * Shows summary cards instead of inputs to help users spot typos.
 */
export default function ReviewPage({
  formData,
  onEdit,
  onDownload,
  isGenerating,
}: ReviewPageProps) {
  const [agreed, setAgreed] = useState(false);

  const handleDownload = () => {
    if (!agreed || isGenerating) return;
    onDownload();
  };

  return (
    <div className="max-w-3xl mx-auto px-4 pb-40">
      {/* HEADER */}
      <div className="mb-8 text-center">
        <h1 className="text-3xl font-bold text-slate-900">Review Your Application</h1>
        <p className="text-slate-500 mt-2">
          Please check every detail carefully. A single typo can cause a rejection.
        </p>
      </div>

      {/* WARNING CARD (If vital info is missing) */}
      {!formData?.aNumber && !formData?.uscisAccount && (
        <div className="bg-yellow-50 border border-yellow-200 p-4 rounded-xl mb-8 flex gap-4 items-start">
          <span className="text-2xl" aria-hidden="true">
            ⚠️
          </span>
          <div>
            <h4 className="font-bold text-yellow-900">No A-Number Provided</h4>
            <p className="text-sm text-yellow-800 mt-1">
              You left the Alien Registration Number blank. This is safe <strong>ONLY</strong> if
              you are a first-time applicant. If you have applied for OPT or a Green Card before,
              you likely have one.
            </p>
          </div>
        </div>
      )}

      {/* SECTION 1: REASON FOR APPLYING */}
      <ReviewSection title="Reason for Applying" stepIndex={0} onEdit={onEdit}>
        <div className="flex items-center gap-3">
          <span className="text-2xl" aria-hidden="true">
            {formData?.reason === 'initial' && '🆕'}
            {formData?.reason === 'replacement' && '💳'}
            {formData?.reason === 'renewal' && '🔄'}
          </span>
          <div>
            <p className="font-bold text-slate-900 capitalize">
              {formData?.reason || 'Not selected'}
            </p>
            <p className="text-xs text-slate-500">Form Part 1</p>
          </div>
        </div>
      </ReviewSection>

      {/* SECTION 2: BIOGRAPHIC INFO */}
      <ReviewSection title="Personal Information" stepIndex={1} onEdit={onEdit}>
        <div className="grid grid-cols-2 gap-y-4 text-sm">
          <InfoRow
            label="Full Name"
            value={`${formData?.firstName ?? ''} ${formData?.lastName ?? ''}`.trim()}
          />
          <InfoRow label="Email" value={formData?.email} />
          <InfoRow label="Phone" value={formData?.phone ?? formData?.daytimePhone} />
          <InfoRow
            label="Gender"
            value={formData?.gender}
            className="capitalize"
          />
          <InfoRow
            label="Marital Status"
            value={formData?.maritalStatus}
            className="capitalize"
          />
          <InfoRow label="A-Number" value={formData?.aNumber || 'N/A'} />
        </div>
      </ReviewSection>

      {/* SECTION 3: ADDRESS */}
      <ReviewSection title="Mailing Address" stepIndex={1} onEdit={onEdit}>
        <div className="text-sm text-slate-900 font-medium">
          {formData?.address}
          <br />
          {formData?.city}, {formData?.state} {formData?.zip}
        </div>
        <p className="text-xs text-slate-500 mt-2">
          *We will use this address to generate the &quot;Smart Compass&quot; filing instructions.
        </p>
      </ReviewSection>

      {/* FINAL DECLARATION */}
      <div className="bg-blue-50 p-6 rounded-xl border border-blue-100 mb-8">
        <label className="flex items-start gap-4 cursor-pointer">
          <input
            type="checkbox"
            className="mt-1 w-5 h-5 rounded border-gray-300 text-blue-600 focus:ring-blue-500"
            checked={agreed}
            onChange={(e) => setAgreed(e.target.checked)}
          />
          <div className="text-sm text-blue-900 text-left">
            <strong>I certify that I have reviewed this data.</strong>
            <br />
            I understand that SafeApply is a tool to help me fill forms, but it is not a law firm.
            I am responsible for mailing the physical package.
          </div>
        </label>
      </div>

      {/* DOWNLOAD / COMPLETE ACTION BAR */}
      <ActionBar
        onNext={handleDownload}
        isLastStep
        nextLabel={isGenerating ? 'Generating PDF...' : 'Download Completed Form I-765'}
        disabled={!agreed || isGenerating}
      />
    </div>
  );
}

// --- SUB-COMPONENTS ---

interface ReviewSectionProps {
  title: string;
  stepIndex: number;
  onEdit: (step: number) => void;
  children: React.ReactNode;
}

function ReviewSection({ title, stepIndex, onEdit, children }: ReviewSectionProps) {
  return (
    <section className="bg-white p-6 rounded-xl shadow-sm border border-slate-200 mb-6 relative group">
      <div className="flex justify-between items-start mb-4 border-b border-slate-100 pb-2">
        <h3 className="font-bold text-slate-800">{title}</h3>
        <button
          type="button"
          onClick={() => onEdit(stepIndex)}
          className="text-blue-600 text-sm font-semibold hover:underline"
        >
          Edit
        </button>
      </div>
      {children}
    </section>
  );
}

interface InfoRowProps {
  label: string;
  value: string | undefined;
  className?: string;
}

function InfoRow({ label, value, className = '' }: InfoRowProps) {
  return (
    <div>
      <span className="block text-xs text-slate-500 uppercase tracking-wide">{label}</span>
      <span className={`font-medium text-slate-900 ${className}`}>{value || '—'}</span>
    </div>
  );
}


