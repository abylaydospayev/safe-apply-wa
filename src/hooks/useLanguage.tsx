"use client";

import React, { createContext, useContext, useState } from 'react';
import { LANGUAGES, type LanguageCode } from '@/locales/config';
import { en, type Dictionary } from '@/locales/en';
import { es } from '@/locales/es';
import { zh } from '@/locales/zh';
import { hi } from '@/locales/hi';
import { vi } from '@/locales/vi';
import { ar } from '@/locales/ar';
import { ko } from '@/locales/ko';
import { ru } from '@/locales/ru';

// Map codes to translation dictionaries
const TRANSLATIONS: Record<LanguageCode, Dictionary> = {
  en,
  es,
  zh,
  hi,
  ko,
  vi,
  ar,
  ru,
};

type LanguageContextType = {
  lang: LanguageCode;
  t: (key: keyof Dictionary) => string;
  setLang: (lang: LanguageCode) => void;
  isRTL: boolean;
  languages: typeof LANGUAGES;
};

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const [lang, setLang] = useState<LanguageCode>('en');

  const t = (key: keyof Dictionary) => {
    const translation = TRANSLATIONS[lang][key];
    return translation || en[key] || (key as string);
  };

  const isRTL = ['ar', 'ur'].includes(lang);

  return (
    <LanguageContext.Provider value={{ lang, t, setLang, isRTL, languages: LANGUAGES }}>
      <div dir={isRTL ? 'rtl' : 'ltr'} data-lang={lang}>
        {children}
      </div>
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const ctx = useContext(LanguageContext);
  if (!ctx) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return ctx;
}


