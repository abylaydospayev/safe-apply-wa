'use client';
import Link from 'next/link';
import Manifesto from '@/components/Manifesto';
import { LanguageSelector } from '@/components/ui/LanguageSelector';
import { useLanguage } from '@/hooks/useLanguage';

export default function Home() {
  const { t } = useLanguage();

  return (
    <main className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <section className="bg-gradient-to-b from-blue-50 to-white py-20 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <div className="flex justify-end mb-4">
            <div className="text-right">
              <label className="block text-[10px] uppercase tracking-wide text-gray-400 mb-1">
                {t('app_title')}
              </label>
              <LanguageSelector />
            </div>
          </div>

          <h1 className="text-5xl md:text-6xl font-extrabold text-blue-900 mb-4">
            {t('home_hero_title_main')} <br className="hidden md:block" />
            <span className="text-blue-600">{t('home_hero_title_accent')}</span>
          </h1>
          <p className="text-xl md:text-2xl text-gray-700 mb-2 font-light">
            {t('home_hero_tagline')}
          </p>
          <p className="text-lg text-gray-600 mb-12 max-w-2xl mx-auto">
            {t('home_hero_body')}
          </p>

          {/* Action Fork: Two Primary Entry Points */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-2xl mx-auto">
            {/* Find Benefits Button */}
            <Link
              href="/screener"
              className="bg-red-600 hover:bg-red-700 text-white font-bold py-6 px-8 rounded-xl shadow-lg transition-all transform hover:scale-105 text-lg"
            >
              {t('home_cta_find_title')}
              <p className="text-sm font-normal mt-2 opacity-90">
                {t('home_cta_find_desc')}
              </p>
            </Link>

            {/* Prepare Forms Button */}
            <Link
              href="/forms"
              className="bg-blue-600 hover:bg-blue-700 text-white font-bold py-6 px-8 rounded-xl shadow-lg transition-all transform hover:scale-105 text-lg"
            >
              {t('home_cta_forms_title')}
              <p className="text-sm font-normal mt-2 opacity-90">
                {t('home_cta_forms_desc')}
              </p>
            </Link>
          </div>

          {/* Trust Indicators */}
          <div className="mt-12 flex flex-wrap justify-center gap-6 text-sm text-gray-600">
            <div className="flex items-center gap-2">
              <span className="text-green-600 font-bold">✓</span>
              <span>{t('home_trust_free')}</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-green-600 font-bold">✓</span>
              <span>{t('home_trust_no_data')}</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-green-600 font-bold">✓</span>
              <span>{t('home_trust_safe')}</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-green-600 font-bold">✓</span>
              <span>{t('home_trust_no_legal')}</span>
            </div>
          </div>
        </div>
      </section>

      {/* Manifesto Section */}
      <Manifesto />
    </main>
  );
}
