import React from 'react';
import { z } from 'zod';
import { FormInput } from '@/components/ui/FormInput';
import { SelectionCard } from '@/components/ui/SelectionCard';
import { ActionBar } from '@/components/layout/ActionBar';
import { useFormValidation } from '@/hooks/useFormValidation';

interface Part2BiographicProps {
  onNext: (data: BiographicData) => void;
  onBack: () => void;
}

const biographicSchema = z.object({
  address: z.string().min(5, 'Address is too short'),
  city: z.string().min(1, 'City is required'),
  state: z
    .string()
    .length(2, 'State must be 2 letters')
    .transform((s) => s.toUpperCase()),
  zip: z.string().regex(/^\d{5}$/, 'Zip code must be 5 digits'),
  gender: z.enum(['male', 'female'], { required_error: 'Please select a gender' }),
  maritalStatus: z.string().optional(),
});

type BiographicData = z.infer<typeof biographicSchema>;

/**
 * Part 2 – Biographic & Address Info
 * Uses SafeApply's "Trust & Efficiency" design system components with Zod validation.
 */
export default function Part2Biographic({ onNext, onBack }: Part2BiographicProps) {
  const { data, errors, handleChange, validate, setData } = useFormValidation<BiographicData>(
    biographicSchema,
    {
      address: '',
      city: '',
      state: '',
      zip: '',
      gender: '' as any,
      maritalStatus: '',
    }
  );

  const handleNextStep = () => {
    // run validation; if OK, bubble data up
    if (validate()) {
      onNext(data);
    } else if (typeof window !== 'undefined') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  return (
    <div className="max-w-3xl mx-auto px-4 pb-32">
      {/* HEADER SECTION */}
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-slate-900">Personal Information</h1>
        <p className="text-slate-500 mt-2">
          We need your current mailing address and some basic details for background checks.
        </p>
      </div>

      {/* SECTION 1: MAILING ADDRESS */}
      <section className="bg-white p-6 md:p-8 rounded-xl shadow-sm border border-slate-200 mb-8">
        <h2 className="text-lg font-bold text-slate-800 mb-6 flex items-center gap-2">
          <span className="bg-blue-100 text-blue-700 p-2 rounded-lg text-xl" aria-hidden="true">
            📬
          </span>
          Mailing Address
        </h2>

        <FormInput
          label="Street Address"
          name="address"
          placeholder="e.g. 123 Main St, Apt 4B"
          value={data.address}
          onChange={(e) => handleChange('address', e.target.value)}
          error={errors.address}
          helperText="This is where USCIS will mail your work permit."
        />

        <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
          <div className="md:col-span-6">
            <FormInput
              label="City"
              name="city"
              value={data.city}
              onChange={(e) => handleChange('city', e.target.value)}
              error={errors.city}
            />
          </div>
          <div className="md:col-span-3">
            <FormInput
              label="State"
              name="state"
              placeholder="WA"
              maxLength={2}
              className="uppercase"
              value={data.state}
              onChange={(e) => handleChange('state', e.target.value.toUpperCase())}
              error={errors.state}
            />
          </div>
          <div className="md:col-span-3">
            <FormInput
              label="Zip Code"
              name="zip"
              placeholder="98204"
              inputMode="numeric"
              value={data.zip}
              onChange={(e) => handleChange('zip', e.target.value)}
              error={errors.zip}
            />
          </div>
        </div>
      </section>

      {/* SECTION 2: GENDER */}
      <section className="mb-8">
        <h2 className="text-lg font-bold text-slate-800 mb-4">Gender</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <SelectionCard
            title="Male"
            description="As it appears on your passport"
            icon="👨"
            selected={data.gender === 'male'}
            onClick={() => handleChange('gender', 'male')}
          />
          <SelectionCard
            title="Female"
            description="As it appears on your passport"
            icon="👩"
            selected={data.gender === 'female'}
            onClick={() => handleChange('gender', 'female')}
          />
        </div>
        {errors.gender && (
          <p className="mt-2 text-sm text-red-600 font-medium flex items-center gap-1">
            <span role="img" aria-label="error">
              ⚠️
            </span>
            {errors.gender}
          </p>
        )}
      </section>

      {/* SECTION 3: MARITAL STATUS */}
      <section className="mb-8">
        <h2 className="text-lg font-bold text-slate-800 mb-4">Marital Status</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <SelectionCard
            title="Single"
            description="Never married"
            icon="👤"
            selected={data.maritalStatus === 'single'}
            onClick={() => handleChange('maritalStatus', 'single')}
          />
          <SelectionCard
            title="Married"
            description="Currently legally married"
            icon="💍"
            selected={data.maritalStatus === 'married'}
            onClick={() => handleChange('maritalStatus', 'married')}
          />
          {/* Additional statuses (Divorced, Widowed) can be added here */}
        </div>
      </section>

      {/* FOOTER ACTION BAR (Sticky on Mobile) */}
      <ActionBar onBack={onBack} onNext={handleNextStep} />
    </div>
  );
}


