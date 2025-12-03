'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import type { Language } from '@/i18n/messages';

export default function LanguagePage() {
  const router = useRouter();

  const chooseLanguage = (lang: Language) => {
    if (typeof window !== 'undefined') {
      window.localStorage.setItem('language', lang);
    }
    router.push('/');
  };

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const stored = window.localStorage.getItem('language');
    if (stored === 'en' || stored === 'es') {
      // If already chosen, send them straight to the main page
      router.push('/');
    }
  }, [router]);

  return (
    <main className="min-h-screen bg-gray-50 flex items-center justify-center px-4">
      <div className="max-w-md w-full bg-white rounded-2xl shadow-lg p-8 border border-gray-100">
        <h1 className="text-2xl font-extrabold text-gray-900 text-center mb-2">
          Choose Your Language
        </h1>
        <p className="text-sm text-gray-600 text-center mb-6">
          Elige tu idioma
        </p>

        <div className="space-y-3">
          <button
            onClick={() => chooseLanguage('en')}
            className="w-full py-3 rounded-lg border border-gray-200 hover:border-blue-500 hover:bg-blue-50 font-semibold text-gray-800"
          >
            English
          </button>
          <button
            onClick={() => chooseLanguage('es')}
            className="w-full py-3 rounded-lg border border-gray-200 hover:border-blue-500 hover:bg-blue-50 font-semibold text-gray-800"
          >
            Español
          </button>
          <button
            disabled
            className="w-full py-3 rounded-lg border border-dashed border-gray-200 bg-gray-50 text-gray-400 font-semibold cursor-not-allowed"
          >
            中文 / Tiếng Việt / Soomaali (coming soon)
          </button>
        </div>

        <p className="mt-6 text-xs text-gray-400 text-center">
          You can change languages anytime from the top of the main screen.
        </p>
      </div>
    </main>
  );
}



import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import type { Language } from '@/i18n/messages';

export default function LanguagePage() {
  const router = useRouter();

  const chooseLanguage = (lang: Language) => {
    if (typeof window !== 'undefined') {
      window.localStorage.setItem('language', lang);
    }
    router.push('/');
  };

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const stored = window.localStorage.getItem('language');
    if (stored === 'en' || stored === 'es') {
      // If already chosen, send them straight to the main page
      router.push('/');
    }
  }, [router]);

  return (
    <main className="min-h-screen bg-gray-50 flex items-center justify-center px-4">
      <div className="max-w-md w-full bg-white rounded-2xl shadow-lg p-8 border border-gray-100">
        <h1 className="text-2xl font-extrabold text-gray-900 text-center mb-2">
          Choose Your Language
        </h1>
        <p className="text-sm text-gray-600 text-center mb-6">
          Elige tu idioma
        </p>

        <div className="space-y-3">
          <button
            onClick={() => chooseLanguage('en')}
            className="w-full py-3 rounded-lg border border-gray-200 hover:border-blue-500 hover:bg-blue-50 font-semibold text-gray-800"
          >
            English
          </button>
          <button
            onClick={() => chooseLanguage('es')}
            className="w-full py-3 rounded-lg border border-gray-200 hover:border-blue-500 hover:bg-blue-50 font-semibold text-gray-800"
          >
            Español
          </button>
          <button
            disabled
            className="w-full py-3 rounded-lg border border-dashed border-gray-200 bg-gray-50 text-gray-400 font-semibold cursor-not-allowed"
          >
            中文 / Tiếng Việt / Soomaali (coming soon)
          </button>
        </div>

        <p className="mt-6 text-xs text-gray-400 text-center">
          You can change languages anytime from the top of the main screen.
        </p>
      </div>
    </main>
  );
}



