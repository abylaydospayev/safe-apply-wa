'use client';

import { useLanguage } from '@/hooks/useLanguage';

interface ReviewCardProps {
  data: {
    firstName?: string;
    lastName?: string;
    middleName?: string;
    aNumber?: string;
    address?: string;
    city?: string;
    state?: string;
    zip?: string;
    ssn?: string;
    category1?: string;
    category2?: string;
    category3?: string;
    dob?: string;
    email?: string;
    daytimePhone?: string;
  };
}

export default function ReviewCard({ data }: ReviewCardProps) {
  const { t } = useLanguage();

  // Build eligibility category display
  const eligibilityCategory = data.category1 && data.category2
    ? `(${data.category1})(${data.category2})${data.category3 ? `(${data.category3})` : ''}`
    : t('i765_review_not_specified');

  // Build full name
  const fullName = [data.firstName, data.middleName, data.lastName]
    .filter(Boolean)
    .join(' ') || t('i765_review_not_provided');

  // Build address
  const addressLine = [
    data.address,
    data.city,
    data.state,
    data.zip,
  ]
    .filter(Boolean)
    .join(', ') || 'Not provided';

  return (
    <div className="bg-gray-50 p-6 rounded-xl border-2 border-gray-300 shadow-sm">
      <h3 className="font-bold text-xl mb-4 text-gray-800 flex items-center gap-2">
        <span>🔍</span>
        <span>{t('i765_review_title')}</span>
      </h3>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
        {/* Full Name */}
        <div className="bg-white p-3 rounded border border-gray-200">
          <span className="text-gray-500 block text-xs mb-1">
            {t('i765_review_full_name')}
          </span>
          <span className="font-bold text-gray-800">{fullName}</span>
        </div>

        {/* A-Number */}
        <div className="bg-white p-3 rounded border border-gray-200">
          <span className="text-gray-500 block text-xs mb-1">
            {t('i765_review_a_number')}
          </span>
          <span className="font-bold font-mono text-gray-800">
            {data.aNumber || <span className="text-red-500 italic">⚠️ Missing</span>}
          </span>
        </div>

        {/* Address */}
        <div className="bg-white p-3 rounded border border-gray-200 md:col-span-2">
          <span className="text-gray-500 block text-xs mb-1">
            {t('i765_review_mailing_address')}
          </span>
          <span className="font-bold text-gray-800">{addressLine}</span>
        </div>

        {/* SSN (if provided) */}
        {data.ssn && (
          <div className="bg-white p-3 rounded border border-gray-200">
            <span className="text-gray-500 block text-xs mb-1">
              {t('i765_review_ssn')}
            </span>
            <span className="font-bold font-mono text-gray-800">{data.ssn}</span>
          </div>
        )}

        {/* Date of Birth */}
        {data.dob && (
          <div className="bg-white p-3 rounded border border-gray-200">
            <span className="text-gray-500 block text-xs mb-1">
              {t('i765_review_dob')}
            </span>
            <span className="font-bold text-gray-800">{data.dob}</span>
          </div>
        )}

        {/* Eligibility Category */}
        <div className="bg-white p-3 rounded border border-gray-200 md:col-span-2">
          <span className="text-gray-500 block text-xs mb-1">
            {t('i765_review_eligibility')}
          </span>
          <span className="font-bold bg-yellow-100 px-3 py-1 rounded inline-block text-gray-800">
            {eligibilityCategory}
          </span>
        </div>

        {/* Contact Info */}
        {(data.email || data.daytimePhone) && (
          <div className="bg-white p-3 rounded border border-gray-200 md:col-span-2">
            <span className="text-gray-500 block text-xs mb-1">
              {t('i765_review_contact')}
            </span>
            <div className="space-y-1">
              {data.email && (
                <span className="block text-gray-800">
                  <span className="font-semibold">{t('i765_review_email_label')}:</span> {data.email}
                </span>
              )}
              {data.daytimePhone && (
                <span className="block text-gray-800">
                  <span className="font-semibold">{t('i765_review_phone_label')}:</span> {data.daytimePhone}
                </span>
              )}
            </div>
          </div>
        )}
      </div>

      <div className="mt-6 p-4 bg-amber-50 border border-amber-200 rounded-lg">
        <p className="text-xs text-amber-900 leading-relaxed">
          {t('i765_review_warning')}
        </p>
      </div>
    </div>
  );
}

