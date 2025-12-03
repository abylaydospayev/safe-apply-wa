'use client';
import Link from 'next/link';
import { useLanguage } from '@/hooks/useLanguage';
import { LanguageSelector } from '@/components/ui/LanguageSelector';

export default function FormsDashboard() {
  const { t } = useLanguage();

  const forms = [
    {
      id: 'i-765',
      titleKey: 'forms_i765_title',
      descKey: 'forms_i765_desc',
      status: 'available',
      href: '/forms/i765',
    },
    {
      id: 'i-912',
      titleKey: 'forms_i912_title',
      descKey: 'forms_i912_desc',
      status: 'coming-soon',
      href: '#',
    },
    {
      id: 'ar-11',
      titleKey: 'forms_ar11_title',
      descKey: 'forms_ar11_desc',
      status: 'coming-soon',
      href: '#',
    },
    {
      id: 'g-639',
      titleKey: 'forms_g639_title',
      descKey: 'forms_g639_desc',
      status: 'coming-soon',
      href: '#',
    },
  ];

  return (
    <main className="min-h-screen bg-gray-50 py-10 px-4">
      <div className="max-w-4xl mx-auto">
        <div className="mb-8 flex flex-col gap-4 md:flex-row md:items-start md:justify-between">
          <div>
            <h1 className="text-4xl font-extrabold text-gray-900 mb-2">
              {t('forms_title')}
            </h1>
            <p className="text-gray-600 text-lg">{t('forms_subtitle')}</p>
          </div>
          <div className="md:ml-4 text-right">
            <label className="block text-[10px] uppercase tracking-wide text-gray-400 mb-1">
              {t('languageToggleLabel')}
            </label>
            <LanguageSelector />
          </div>
        </div>

        <div className="mb-6 p-4 bg-amber-50 border border-amber-200 rounded-lg">
          <h3 className="font-semibold text-amber-900 mb-2 text-sm">
            {t('i765_prose_title')}
          </h3>
          <p className="text-xs text-amber-900 leading-relaxed">{t('forms_prose_body')}</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {forms.map((form) => (
            <div
              key={form.id}
              className={`bg-white rounded-xl shadow-md border-2 p-6 transition-all ${
                form.status === 'available'
                  ? 'border-blue-200 hover:border-blue-400 hover:shadow-lg'
                  : 'border-gray-200 opacity-75'
              }`}
            >
              <div className="flex justify-between items-start mb-3">
                <h3 className="text-xl font-bold text-gray-900">
                  {t(form.titleKey as any)}
                </h3>
                {form.status === 'available' ? (
                  <span className="bg-green-100 text-green-800 text-xs font-bold px-2 py-1 rounded-full">
                    {t('forms_status_available')}
                  </span>
                ) : (
                  <span className="bg-gray-100 text-gray-600 text-xs font-bold px-2 py-1 rounded-full">
                    {t('forms_status_coming_soon')}
                  </span>
                )}
              </div>
              <p className="text-sm text-gray-600 mb-4">
                {t(form.descKey as any)}
              </p>
              {form.status === 'available' ? (
                <Link
                  href={form.href}
                  className="block w-full bg-blue-600 hover:bg-blue-700 text-white font-bold text-center py-3 rounded-lg transition-colors"
                >
                  {t('forms_start_form_cta')}
                </Link>
              ) : (
                <button
                  disabled
                  className="block w-full bg-gray-300 text-gray-500 font-bold text-center py-3 rounded-lg cursor-not-allowed"
                >
                  {t('forms_status_coming_soon')}
                </button>
              )}
            </div>
          ))}
        </div>

        <div className="mt-8 p-6 bg-blue-50 rounded-xl border border-blue-200">
          <h3 className="font-bold text-blue-900 mb-2">{t('forms_how_title')}</h3>
          <ul className="text-sm text-blue-900 space-y-2 list-disc list-inside">
            <li>{t('forms_how_step1')}</li>
            <li>{t('forms_how_step2')}</li>
            <li>{t('forms_how_step3')}</li>
            <li>{t('forms_how_step4')}</li>
          </ul>
        </div>
      </div>
    </main>
  );
}
