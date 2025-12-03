export type LanguageCode =
  | 'en'
  | 'es'
  | 'zh'
  | 'hi'
  | 'ko'
  | 'vi'
  | 'ar'
  | 'ru';

export const LANGUAGES: { code: LanguageCode; label: string; flag: string }[] = [
  { code: 'en', label: 'English', flag: '🇺🇸' },
  { code: 'es', label: 'Español (Spanish)', flag: '🇲🇽' },
  { code: 'zh', label: '中文 (Chinese)', flag: '🇨🇳' },
  { code: 'hi', label: 'हिन्दी (Hindi)', flag: '🇮🇳' },
  { code: 'ko', label: '한국어 (Korean)', flag: '🇰🇷' },
  { code: 'vi', label: 'Tiếng Việt (Vietnamese)', flag: '🇻🇳' },
  { code: 'ar', label: 'العربية (Arabic)', flag: '🇸🇦' },
  { code: 'ru', label: 'Русский (Russian)', flag: '🇷🇺' },
];


