'use client';
import { useState } from 'react';
import GuideModal from '@/components/GuideModal';
import { LanguageSelector } from '@/components/ui/LanguageSelector';
import { useLanguage } from '@/hooks/useLanguage';

export default function ScreenerPage() {
  const { t, lang } = useLanguage();

  const [loading, setLoading] = useState(false);
  const [results, setResults] = useState<any>(null);
  const [selectedProgramId, setSelectedProgramId] = useState<string | null>(null);

  const [formData, setFormData] = useState({
    householdSize: 1,
    monthlyIncome: 0,
    immigrationStatus: 'green_card',
    hasChildren: false,
    zip: '',
  });

  const shareOnWhatsApp = (programName: string) => {
    const isSpanish = lang === 'es';
    const text =
      isSpanish
        ? `Hola. Descubrí que podría calificar para ${programName} usando esta aplicación segura. Mira si tú también calificas aquí: https://wa.kopsaqtau.com`
        : `Hi! I found out I might qualify for ${programName} using this safe app. Check yours here: https://wa.kopsaqtau.com`;
    window.open(`https://wa.me/?text=${encodeURIComponent(text)}`, '_blank');
  };

  const checkEligibility = async () => {
    setLoading(true);
    try {
      const res = await fetch('/api/eligibility', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });
      const data = await res.json();
      setResults(data);

      const eligibleProgramIds = Array.isArray(data?.eligiblePrograms)
        ? data.eligiblePrograms.map((p: any) => p.id)
        : [];

      fetch('/api/analytics/log', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          income: formData.monthlyIncome,
          householdSize: formData.householdSize,
          zip: formData.zip || null,
          eligibleProgramIds,
        }),
      }).catch((err) => {
        console.error('Failed to log analytics', err);
      });
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="min-h-screen bg-gray-50 py-10 px-4">
      <div className="max-w-4xl mx-auto">
        {/* Header + language toggle */}
        <div className="flex flex-col md:flex-row md:items-start md:justify-between mb-6 gap-4">
          <div className="flex-1 text-center md:text-left">
            <p className="text-xs font-semibold tracking-wide text-blue-600 uppercase mb-1">
              {t('stepLabel')}
            </p>
            <h1 className="text-3xl md:text-4xl font-extrabold text-blue-900">{t('title')}</h1>
            <p className="text-gray-600 mt-2 text-sm md:text-base">{t('subtitle')}</p>
          </div>
          <div className="md:ml-4">
            <label className="block text-[10px] uppercase tracking-wide text-gray-400 mb-1">
              {t('languageToggleLabel')}
            </label>
            <LanguageSelector />
          </div>
        </div>

        {/* Main grid: form + results */}
        <div className="grid grid-cols-1 md:grid-cols-[minmax(0,1.2fr)_minmax(0,1fr)] gap-6 items-start mt-4">
          {/* Form card */}
          <section
            aria-label={t('formAriaLabel') ?? 'Benefit eligibility form'}
            className="bg-white p-6 rounded-xl shadow-lg border border-gray-100"
          >
            <h2 className="text-sm font-semibold text-gray-500 uppercase tracking-wide mb-4">
              {t('householdSectionTitle')}
            </h2>
            <div className="space-y-4">
              {/* Household size */}
              <div>
                <label className="block text-sm font-bold text-gray-700 mb-1" htmlFor="householdSize">
                  {t('householdSizeLabel')}
                </label>
                <select
                  id="householdSize"
                  className="w-full p-3 border border-gray-300 rounded-lg bg-white text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  value={formData.householdSize}
                  onChange={(e) =>
                    setFormData({ ...formData, householdSize: Number(e.target.value) })
                  }
                >
                  {[1, 2, 3, 4, 5, 6, 7, 8].map((num) => (
                    <option key={num} value={num}>
                      {num} {t('peopleSuffix')}
                    </option>
                  ))}
                </select>
              </div>

              {/* Monthly income */}
              <div>
                <label className="block text-sm font-bold text-gray-700 mb-1" htmlFor="monthlyIncome">
                  {t('monthlyIncomeLabel')}
                </label>
                <div className="relative">
                  <span className="absolute left-3 top-3 text-gray-500 text-sm">$</span>
                  <input
                    id="monthlyIncome"
                    type="number"
                    min={0}
                    className="w-full p-3 pl-7 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                    placeholder="2000"
                    value={formData.monthlyIncome || ''}
                    onChange={(e) =>
                      setFormData({ ...formData, monthlyIncome: Number(e.target.value) })
                    }
                  />
                </div>
                <p className="text-xs text-gray-400 mt-1">
                  {t('incomeHelper')}
                </p>
              </div>

              {/* ZIP code */}
              <div>
                <label className="block text-sm font-bold text-gray-700 mb-1" htmlFor="zip">
                  {t('zipLabel')}
                </label>
                <input
                  id="zip"
                  type="text"
                  inputMode="numeric"
                  maxLength={10}
                  className="w-full p-3 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  placeholder="98201"
                  value={formData.zip}
                  onChange={(e) => setFormData({ ...formData, zip: e.target.value })}
                />
              <p className="text-xs text-gray-400 mt-1">{t('zipHelper')}</p>
              </div>

              {/* Immigration status */}
              <div>
                <label
                  className="block text-sm font-bold text-gray-700 mb-1"
                  htmlFor="immigrationStatus"
                >
                  {t('immigrationStatusLabel')}
                </label>
                <select
                  id="immigrationStatus"
                  className="w-full p-3 border border-gray-300 rounded-lg bg-white text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  value={formData.immigrationStatus}
                  onChange={(e) =>
                    setFormData({ ...formData, immigrationStatus: e.target.value })
                  }
                >
                  <option value="green_card">{t('statusGreenCard')}</option>
                  <option value="citizen">{t('statusCitizen')}</option>
                  <option value="refugee">{t('statusRefugee')}</option>
                  <option value="undocumented">
                    {t('statusUndocumented')}
                  </option>
                  <option value="other_visa">
                    {t('statusOtherVisa')}
                  </option>
                </select>
              </div>

              {/* Children */}
              <div className="flex items-center space-x-3 py-1">
                <input
                  type="checkbox"
                  id="children"
                  className="w-4 h-4 text-blue-600 rounded border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500"
                  checked={formData.hasChildren}
                  onChange={(e) =>
                    setFormData({ ...formData, hasChildren: e.target.checked })
                  }
                />
                <label htmlFor="children" className="text-sm text-gray-700">
                  {t('childrenLabel')}
                </label>
              </div>

              {/* Submit button */}
              <button
                type="button"
                onClick={checkEligibility}
                disabled={loading}
                aria-busy={loading}
                className="w-full bg-blue-600 hover:bg-blue-700 disabled:bg-gray-400 disabled:cursor-not-allowed text-white font-bold py-3 rounded-lg shadow-md transition-all active:scale-95 mt-2 flex items-center justify-center gap-2 text-sm"
              >
                {loading && (
                  <span className="inline-block h-4 w-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                )}
                <span>{loading ? t('checkingButton') : t('checkButton')}</span>
              </button>
            </div>
          </section>

          {/* Results panel */}
          {results && (
            <section
              aria-live="polite"
              className="mt-2 md:mt-0 animate-fade-in bg-white p-5 rounded-xl shadow border border-gray-100"
            >
              {results.warnings?.length > 0 && (
              <div className="mb-4 p-4 bg-amber-50 border border-amber-200 rounded-lg">
                <h3 className="font-bold text-amber-800 text-sm flex items-center">
                  ⚠️ {t('warningTitle')}
                </h3>
                <ul className="list-disc list-inside text-sm text-amber-800 mt-1">
                  {results.warnings.map((w: string, i: number) => <li key={i}>{w}</li>)}
                </ul>
              </div>
            )}

              {results.eligiblePrograms.length > 0 ? (
              <div className="space-y-4">
                <div className="p-4 bg-green-100 rounded-lg text-green-900 text-center font-bold">
                  {`🎉 ${t('eligibleHeading').replace(
                    '{count}',
                    String(results.eligiblePrograms.length),
                  )}`}
                </div>
                
                {results.eligiblePrograms.map((prog: any) => (
                  <div key={prog.id} className="bg-white p-5 rounded-xl shadow border border-gray-100">
                    <div className="flex justify-between items-start">
                      <div>
                        <h3 className="font-bold text-lg text-gray-900">{prog.name}</h3>
                        <p className="text-sm text-gray-600 mt-1">{prog.description}</p>
                      </div>
                      <span className="bg-blue-100 text-blue-800 text-xs font-bold px-2 py-1 rounded-full whitespace-nowrap">
                        {prog.badge}
                      </span>
                    </div>
                    <button 
                      onClick={() => setSelectedProgramId(prog.id)}
                      className="mt-4 block w-full text-center bg-gray-50 hover:bg-gray-100 text-blue-600 font-bold py-2 rounded border border-gray-200"
                    >
                      Start Application &rarr;
                    </button>
                    <button 
                      onClick={() => shareOnWhatsApp(prog.name)}
                      className="mt-2 text-green-600 font-bold text-sm flex items-center gap-2"
                    >
                      <img src="/whatsapp-icon.png" className="w-4 h-4" alt="WhatsApp" />{' '}
                      {t('shareWithFriend')}
                    </button>
                  </div>
                ))}
              </div>
              ) : (
              <div className="p-6 bg-gray-100 rounded-lg text-center text-gray-600">
                {t('noProgramsMessage')}
              </div>
            )}

              <div className="mt-8 border-t pt-5">
                <h4 className="text-xs font-bold text-gray-500 uppercase tracking-wide mb-2">
                  {t('immigrationSafetyTitle')}
                </h4>
                <p className="text-sm text-gray-600 leading-relaxed">
                  {t('immigrationSafetyBody')}
                  <br />
                  <span className="text-xs text-gray-400 block mt-1">
                    {t('immigrationSafetySource')}
                  </span>
                </p>
              </div>
            </section>
          )}
        </div>
      </div>

      {selectedProgramId && (
        <GuideModal
          programId={selectedProgramId}
          onClose={() => setSelectedProgramId(null)}
        />
      )}
    </main>
  );
}


