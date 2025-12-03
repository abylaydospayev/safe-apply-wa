import React, { useState } from 'react';
import { SelectionCard } from '@/components/ui/SelectionCard';
import { ActionBar } from '@/components/layout/ActionBar';

// Precise options from Form I-765 Part 1
const REASON_OPTIONS = [
  {
    id: 'initial',
    title: 'Initial permission to accept employment',
    icon: '🆕',
    description:
      'Choose this if you have never applied for work authorization BEFORE, or if you are applying under a NEW category (e.g. changing from F-1 to H-4).',
  },
  {
    id: 'replacement',
    title: 'Replacement of lost/damaged card',
    icon: '💳',
    description:
      'Choose this if your previous card was lost, stolen, or damaged. Do NOT choose this if your card is just expiring.',
  },
  {
    id: 'renewal',
    title: 'Renewal of my permission',
    icon: '🔄',
    description:
      'Choose this ONLY if you already have a card, it is expiring soon (within 180 days), and you are applying under the SAME category.',
  },
] as const;

interface Part1ReasonProps {
  onNext: (data: { reason: string }) => void;
}

export default function Part1Reason({ onNext }: Part1ReasonProps) {
  const [selected, setSelected] = useState<string>('');

  const handleNext = () => {
    if (!selected) {
      // Lightweight safeguard – in the full flow this will be replaced with Zod/inline errors
      alert('Please select a reason.');
      return;
    }
    onNext({ reason: selected });
  };

  return (
    <div className="max-w-3xl mx-auto px-4 pb-32">
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-slate-900">Reason for Applying</h1>
        <p className="text-slate-500 mt-2">
          This tells USCIS which queue to put your application in.
        </p>
      </div>

      <section className="space-y-4">
        {REASON_OPTIONS.map((option) => (
          <SelectionCard
            key={option.id}
            title={option.title}
            description={option.description}
            icon={option.icon}
            selected={selected === option.id}
            onClick={() => setSelected(option.id)}
          />
        ))}
      </section>

      {/* Helper warning for "Renewal" */}
      {selected === 'renewal' && (
        <div className="mt-6 bg-yellow-50 border border-yellow-200 p-4 rounded-xl flex gap-3">
          <span className="text-2xl" aria-hidden="true">
            ⚠️
          </span>
          <div className="text-sm text-yellow-800">
            <strong>Check your Category:</strong> You cannot renew if you are changing status
            (e.g. F-1 to H-1B). That counts as &quot;Initial&quot;.
          </div>
        </div>
      )}

      <ActionBar onNext={handleNext} />
    </div>
  );
}


