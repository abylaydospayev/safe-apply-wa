'use client';

import { useState, useEffect } from 'react';
import { PDFDocument } from 'pdf-lib';
import { generateI765 } from '@/services/pdf/pdfFiller';
import DevTools from '@/components/forms/DevTools';
import MaskedInput from '@/components/forms/MaskedInput';
import ReviewCard from '@/components/forms/ReviewCard';
import Tooltip from '@/components/forms/Tooltip';
import { useLocalStorage } from '@/hooks/useLocalStorage';
import { SaveStatus } from '@/components/ui/SaveStatus';
import { useLanguage } from '@/hooks/useLanguage';
import { LanguageSelector } from '@/components/ui/LanguageSelector';

// Initial form state for I-765
const INITIAL_FORM_DATA = {
  // Part 1
    reason: 'initial' as 'initial' | 'replacement' | 'renewal',

  // Part 2: Names
    lastName: '',
    firstName: '',
    middleName: '',
    hasOtherNames: false,
    otherName1First: '',
    otherName1Middle: '',
    otherName1Last: '',
    otherName2First: '',
    otherName2Middle: '',
    otherName2Last: '',

  // Mailing Address
  careOf: '',
    address: '',
    apt: '',
  aptType: 'apt' as 'apt' | 'ste' | 'flr' | undefined,
    city: '',
    state: '',
    zip: '',

  // Physical Address
  sameAddress: true,
  physAddress: '',
  physApt: '',
  physAptType: 'apt' as 'apt' | 'ste' | 'flr' | undefined,
  physCity: '',
  physState: '',
  physZip: '',

  // Demographics
    aNumber: '',
  uscisAccount: '',
  gender: undefined as 'male' | 'female' | undefined,
  maritalStatus: undefined as 'single' | 'married' | 'divorced' | 'widowed' | undefined,
  prevFiled: undefined as boolean | undefined,
  hasSSN: undefined as boolean | undefined,
    ssn: '',

  // SSN Application
  wantsSSN: undefined as boolean | undefined,
  consentSSN: undefined as boolean | undefined,
  fatherLastName: '',
  fatherFirstName: '',
  motherLastName: '',
  motherFirstName: '',

  // Citizenship
  countryCitizenship1: '',
  countryCitizenship2: '',

  // Birth Info
  birthCity: '',
  birthProvince: '',
  birthCountry: '',
  dob: '', // mm/dd/yyyy

  // Arrival Info
  i94Number: '',
  passportNumber: '',
  travelDocNumber: '',
  passportCountry: '',
  passportExpiration: '', // mm/dd/yyyy
  lastArrivalDate: '', // mm/dd/yyyy
  lastArrivalPlace: '',
  statusLastArrival: '',
  statusCurrent: '',
  sevisNumber: '',

  // Eligibility
  category1: '',
  category2: '',
  category3: '',

  // Part 3: Applicant Statement
  speaksEnglish: true,
  interpreterLanguage: '',
  hasPreparer: false,
  preparerName: '',
  daytimePhone: '',
  mobilePhone: '',
  email: '',
  abcSettlement: false,

  // System
    isPermissionAccepted: false,
};

export default function I765FormPage() {
  const { t } = useLanguage();

  const [loading, setLoading] = useState(false);
  const [debugMode, setDebugMode] = useState(false);
  const [showPreview, setShowPreview] = useState(false);
  const [pdfFields, setPdfFields] = useState<Array<{ name: string; type: string }>>([]);
  const [inspecting, setInspecting] = useState(false);
  const [showPdfPreview, setShowPdfPreview] = useState(false);
  const [pdfPreviewUrl, setPdfPreviewUrl] = useState<string | null>(null);
  const [formData, setFormData, clearFormData] = useLocalStorage<typeof INITIAL_FORM_DATA>(
    'safeapply-i765-draft',
    INITIAL_FORM_DATA,
  );

  // Cleanup PDF preview URL on unmount
  useEffect(() => {
    return () => {
      if (pdfPreviewUrl) {
        window.URL.revokeObjectURL(pdfPreviewUrl);
      }
    };
  }, [pdfPreviewUrl]);

  const inspectPdfFields = async () => {
    setInspecting(true);
    try {
      const url = '/forms/i-765-flat-smart.pdf';
      const existingPdfBytes = await fetch(url).then((res) => res.arrayBuffer());
      const pdfDoc = await PDFDocument.load(existingPdfBytes);
      
      let form;
      try {
        form = pdfDoc.getForm();
      } catch (err: any) {
        alert(`❌ PDF has no form fields!\n\nError: ${err.message}\n\nThis PDF might be "flat" (no fillable fields). You may need to use a different PDF file with actual form fields.`);
        setPdfFields([]);
        return;
      }
      
      const fields = form.getFields();
      
      if (fields.length === 0) {
        alert('⚠️ PDF loaded but has 0 form fields. This PDF might be "flat" (no fillable fields).');
        setPdfFields([]);
        return;
      }
      
      const fieldList = fields.map((field: any) => ({
        name: field.getName(),
        type: field.constructor.name,
      }));
      
      setPdfFields(fieldList);
      console.log('=== PDF FIELDS FOUND ===');
      console.log(`Total fields: ${fields.length}`);
      fieldList.forEach((f) => {
        console.log(`${f.type}: ${f.name}`);
      });
      console.log('========================');
      
      // Auto-expand preview if it's closed
      if (!showPreview) {
        setShowPreview(true);
      }
    } catch (err: any) {
      console.error('Failed to inspect PDF:', err);
      alert(`Failed to inspect PDF: ${err.message}\n\nCheck browser console (F12) for details.`);
      setPdfFields([]);
    } finally {
      setInspecting(false);
    }
  };

  const handleDownload = async () => {
    setLoading(true);
    try {
      // Transform formData to match PDF filler interface
      const dataForPdf = {
        // Part 1
        reason: formData.reason,
        
        // Part 2: Names
        lastName: formData.lastName,
        firstName: formData.firstName,
        middleName: formData.middleName,
        otherNames: formData.hasOtherNames
          ? [
              {
                firstName: formData.otherName1First,
                lastName: formData.otherName1Last,
                middleName: formData.otherName1Middle,
              },
              ...(formData.otherName2First || formData.otherName2Last
                ? [
                    {
                      firstName: formData.otherName2First,
                      lastName: formData.otherName2Last,
                      middleName: formData.otherName2Middle,
                    },
                  ]
                : []),
            ].filter((name) => name.firstName || name.lastName)
          : [],
        
        // Mailing Address
        careOf: formData.careOf || undefined,
        address: formData.address,
        apt: formData.apt || undefined,
        aptType: formData.aptType || undefined,
        city: formData.city,
        state: formData.state,
        zip: formData.zip,
        
        // Physical Address (conditional)
        sameAddress: formData.sameAddress,
        physAddress: formData.physAddress || undefined,
        physApt: formData.physApt || undefined,
        physAptType: formData.physAptType || undefined,
        physCity: formData.physCity || undefined,
        physState: formData.physState || undefined,
        physZip: formData.physZip || undefined,
        
        // Demographics
        aNumber: formData.aNumber || undefined,
        uscisAccount: formData.uscisAccount || undefined,
        gender: formData.gender,
        maritalStatus: formData.maritalStatus,
        prevFiled: formData.prevFiled,
        hasSSN: formData.hasSSN,
        ssn: formData.ssn || undefined,
        
        // SSN Application
        wantsSSN: formData.wantsSSN,
        consentSSN: formData.consentSSN,
        fatherLastName: formData.fatherLastName || undefined,
        fatherFirstName: formData.fatherFirstName || undefined,
        motherLastName: formData.motherLastName || undefined,
        motherFirstName: formData.motherFirstName || undefined,
        
        // Citizenship
        countryCitizenship1: formData.countryCitizenship1 || undefined,
        countryCitizenship2: formData.countryCitizenship2 || undefined,
        
        // Birth Info
        birthCity: formData.birthCity || undefined,
        birthProvince: formData.birthProvince || undefined,
        birthCountry: formData.birthCountry || undefined,
        dob: formData.dob || undefined,
        
        // Arrival Info
        i94Number: formData.i94Number || undefined,
        passportNumber: formData.passportNumber || undefined,
        travelDocNumber: formData.travelDocNumber || undefined,
        passportCountry: formData.passportCountry || undefined,
        passportExpiration: formData.passportExpiration || undefined,
        lastArrivalDate: formData.lastArrivalDate || undefined,
        lastArrivalPlace: formData.lastArrivalPlace || undefined,
        statusLastArrival: formData.statusLastArrival || undefined,
        statusCurrent: formData.statusCurrent || undefined,
        sevisNumber: formData.sevisNumber || undefined,
        
        // Eligibility Category (3 separate fields)
        category1: formData.category1 || undefined,
        category2: formData.category2 || undefined,
        category3: formData.category3 || undefined,
        
        // Part 3: Applicant Statement
        speaksEnglish: formData.speaksEnglish, // true = English, false = needs interpreter
        interpreterLanguage: formData.interpreterLanguage || undefined,
        hasPreparer: formData.hasPreparer,
        preparerName: formData.preparerName || undefined,
        
        // Contact Info
        daytimePhone: formData.daytimePhone || undefined,
        mobilePhone: formData.mobilePhone || undefined,
        email: formData.email || undefined,
        abcSettlement: formData.abcSettlement,
        
        // System
        isPermissionAccepted: formData.isPermissionAccepted,
      };

      if (debugMode) {
        console.log('📋 Form Data Being Sent to PDF Filler:', dataForPdf);
      }

      const pdfBytes = await generateI765(dataForPdf, debugMode);
      const blob = new Blob([pdfBytes as BlobPart], { type: 'application/pdf' });
      
      // Create preview URL instead of downloading immediately
      const url = window.URL.createObjectURL(blob);
      setPdfPreviewUrl(url);
      setShowPdfPreview(true);
      
      if (debugMode) {
        console.log('✅ PDF generated successfully!');
      }
    } catch (e) {
      console.error('❌ Error generating PDF:', e);
      alert('Error generating PDF. Please check the console for details.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="min-h-screen bg-gray-50 py-10 px-4">
      <DevTools setFormData={setFormData} />
      <div className="max-w-3xl mx-auto">
        <div className="flex flex-col gap-3 md:flex-row md:items-start md:justify-between mb-4">
          <div>
            <h1 className="text-3xl font-bold mb-2 text-slate-900">{t('i765_title')}</h1>
            <p className="text-sm text-gray-600 mb-1">{t('i765_intro')}</p>
          </div>
          <div className="md:ml-4 text-right">
            <label className="block text-[10px] uppercase tracking-wide text-gray-400 mb-1">
              {t('languageToggleLabel')}
            </label>
            <LanguageSelector />
          </div>
        </div>

        <div className="bg-white p-6 rounded-xl shadow-md space-y-6 border border-gray-100">
          <div className="p-4 bg-amber-50 rounded-lg border border-amber-200">
            <h2 className="font-semibold text-amber-900 mb-2 text-sm">
              {t('i765_prose_title')}
            </h2>
            <p className="text-xs text-amber-900 leading-relaxed">{t('i765_prose_intro')}</p>
            <ul className="mt-2 space-y-1 text-xs text-amber-900 list-disc list-inside">
              <li>{t('i765_prose_bullet1')}</li>
              <li>{t('i765_prose_bullet2')}</li>
              <li>{t('i765_prose_bullet3')}</li>
            </ul>
          </div>

            {/* PART 1: REASON FOR APPLYING */}
          <div className="border-b pb-4">
              <h2 className="font-semibold text-gray-700 mb-3">
                {t('i765_part1_title')}
              </h2>
              <p className="text-xs text-gray-500 mb-3">{t('i765_part1_helper')}</p>
              <div className="space-y-2">
                <label className="flex items-center gap-2 cursor-pointer">
                  <input
                    type="radio"
                    name="reason"
                    value="initial"
                    checked={formData.reason === 'initial'}
                    onChange={(e) => setFormData({ ...formData, reason: e.target.value as 'initial' })}
                    className="w-4 h-4"
                  />
                  <span className="text-sm text-gray-700">
                    {t('i765_part1_opt_initial')}
                  </span>
                </label>
                <label className="flex items-center gap-2 cursor-pointer">
                  <input
                    type="radio"
                    name="reason"
                    value="replacement"
                    checked={formData.reason === 'replacement'}
                    onChange={(e) => setFormData({ ...formData, reason: e.target.value as 'replacement' })}
                    className="w-4 h-4"
                  />
                  <span className="text-sm text-gray-700">
                    {t('i765_part1_opt_replacement')}
                  </span>
                </label>
                <label className="flex items-center gap-2 cursor-pointer">
                  <input
                    type="radio"
                    name="reason"
                    value="renewal"
                    checked={formData.reason === 'renewal'}
                    onChange={(e) => setFormData({ ...formData, reason: e.target.value as 'renewal' })}
                    className="w-4 h-4"
                  />
                  <span className="text-sm text-gray-700">
                    {t('i765_part1_opt_renewal')}
                  </span>
                </label>
              </div>
            </div>

          {/* PART 2: NAMES */}
          <div className="border-b pb-4">
            <h2 className="font-semibold text-gray-700 mb-3">
              {t('i765_part2_title')}
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700">
                  {t('i765_label_first_name')}
                </label>
                <input
                  type="text"
                  className="w-full p-2 border rounded mt-1"
                  value={formData.firstName}
                  onChange={(e) => setFormData({ ...formData, firstName: e.target.value })}
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700">
                  {t('i765_label_last_name')}
                </label>
                <input
                  type="text"
                  className="w-full p-2 border rounded mt-1"
                  value={formData.lastName}
                  onChange={(e) => setFormData({ ...formData, lastName: e.target.value })}
                />
              </div>
            </div>
            <div className="mt-4">
              <label className="block text-sm font-medium text-gray-700">
                {t('i765_label_middle_name')}
              </label>
              <input
                type="text"
                className="w-full p-2 border rounded mt-1"
                value={formData.middleName}
                onChange={(e) => setFormData({ ...formData, middleName: e.target.value })}
              />
          </div>

            {/* Other Names */}
            <div className="mt-4 border-t pt-4">
              <label className="flex items-center gap-2 mb-3 cursor-pointer">
              <input
                type="checkbox"
                checked={formData.hasOtherNames}
                onChange={(e) => setFormData({ ...formData, hasOtherNames: e.target.checked })}
                className="w-4 h-4"
              />
                <span className="text-sm text-gray-700">
                  {t('i765_label_has_other_names')}
                </span>
            </label>
            {formData.hasOtherNames && (
                <div className="space-y-3 bg-gray-50 p-4 rounded">
                  <div>
                    <label className="text-xs font-bold text-gray-500 mb-1 block">
                      {t('i765_label_other_name1')}
                    </label>
                    <div className="grid grid-cols-3 gap-2">
                    <input
                      className="p-2 border rounded text-sm"
                        placeholder={t('i765_placeholder_first')}
                      value={formData.otherName1First}
                      onChange={(e) => setFormData({ ...formData, otherName1First: e.target.value })}
                    />
                    <input
                      className="p-2 border rounded text-sm"
                      placeholder={t('i765_placeholder_middle')}
                      value={formData.otherName1Middle}
                      onChange={(e) => setFormData({ ...formData, otherName1Middle: e.target.value })}
                    />
                    <input
                      className="p-2 border rounded text-sm"
                        placeholder={t('i765_placeholder_last')}
                      value={formData.otherName1Last}
                      onChange={(e) => setFormData({ ...formData, otherName1Last: e.target.value })}
                    />
                  </div>
                </div>
                {(formData.otherName1First || formData.otherName1Last) && (
                    <div>
                      <label className="text-xs font-bold text-gray-500 mb-1 block">
                        {t('i765_label_other_name2')}
                      </label>
                      <div className="grid grid-cols-3 gap-2">
                      <input
                        className="p-2 border rounded text-sm"
                          placeholder={t('i765_placeholder_first')}
                        value={formData.otherName2First}
                        onChange={(e) => setFormData({ ...formData, otherName2First: e.target.value })}
                      />
                      <input
                        className="p-2 border rounded text-sm"
                        placeholder={t('i765_placeholder_middle')}
                        value={formData.otherName2Middle}
                        onChange={(e) => setFormData({ ...formData, otherName2Middle: e.target.value })}
                      />
                      <input
                        className="p-2 border rounded text-sm"
                          placeholder={t('i765_placeholder_last')}
                        value={formData.otherName2Last}
                        onChange={(e) => setFormData({ ...formData, otherName2Last: e.target.value })}
                      />
                    </div>
                  </div>
                )}
              </div>
            )}
            </div>
          </div>

          {/* MAILING ADDRESS */}
          <div className="border-b pb-4">
            <h2 className="font-semibold text-gray-700 mb-3">
              {t('i765_section_mailing_title')}
            </h2>
            <div className="space-y-3">
              <div>
                <label className="text-xs font-bold text-gray-500">
                  {t('i765_label_in_care')}
                </label>
                <input
                  className="w-full p-2 border rounded bg-white text-gray-900 placeholder-gray-400"
                  value={formData.careOf ?? ''}
                  onChange={(e) => setFormData({ ...formData, careOf: e.target.value })}
                />
              </div>
              <div className="grid grid-cols-12 gap-2">
              <div className="col-span-8">
                <label className="text-xs font-bold text-gray-500">
                  {t('i765_label_street')}
                </label>
                <input
                  className="w-full p-2 border rounded bg-white text-gray-900 placeholder-gray-400"
                  value={formData.address}
                  onChange={(e) => setFormData({ ...formData, address: e.target.value })}
                />
              </div>
              <div className="col-span-4">
                  <label className="text-xs font-bold text-gray-500">
                    {t('i765_label_apt_line')}
                  </label>
                  <div className="flex gap-1">
                    <select
                    className="w-16 p-2 border rounded text-xs bg-white text-gray-900"
                      value={formData.aptType || ''}
                      onChange={(e) => setFormData({ ...formData, aptType: e.target.value as 'apt' | 'ste' | 'flr' })}
                    >
                      <option value="">{t('i765_label_apt_line')}</option>
                      <option value="apt">{t('i765_option_apt')}</option>
                      <option value="ste">{t('i765_option_ste')}</option>
                      <option value="flr">{t('i765_option_flr')}</option>
                    </select>
                <input
                      className="flex-1 p-2 border rounded bg-white text-gray-900 placeholder-gray-400"
                      placeholder={t('i765_placeholder_apt_number')}
                  value={formData.apt}
                  onChange={(e) => setFormData({ ...formData, apt: e.target.value })}
                />
              </div>
                </div>
              </div>
              <div className="grid grid-cols-12 gap-2">
              <div className="col-span-5">
                <label className="text-xs font-bold text-gray-500">
                  {t('i765_label_city')}
                </label>
                <input
                  className="w-full p-2 border rounded bg-white text-gray-900 placeholder-gray-400"
                  value={formData.city}
                  onChange={(e) => setFormData({ ...formData, city: e.target.value })}
                />
              </div>
              <div className="col-span-3">
                <label className="text-xs font-bold text-gray-500">
                  {t('i765_label_state')}
                </label>
                <input
                  className="w-full p-2 border rounded bg-white text-gray-900 placeholder-gray-400"
                  placeholder={t('i765_placeholder_state')}
                  maxLength={2}
                  value={formData.state}
                    onChange={(e) => setFormData({ ...formData, state: e.target.value.toUpperCase() })}
                />
              </div>
              <div className="col-span-4">
                <label className="text-xs font-bold text-gray-500">
                  {t('i765_label_zip')}
                </label>
                <input
                  className="w-full p-2 border rounded bg-white text-gray-900 placeholder-gray-400"
                  maxLength={5}
                  value={formData.zip}
                  onChange={(e) => setFormData({ ...formData, zip: e.target.value })}
                />
              </div>
            </div>
          </div>

            {/* Physical Address */}
            <div className="mt-4 border-t pt-4">
              <label className="flex items-center gap-2 mb-3 cursor-pointer">
                <input
                  type="checkbox"
                  checked={formData.sameAddress}
                  onChange={(e) => setFormData({ ...formData, sameAddress: e.target.checked })}
                  className="w-4 h-4"
                />
                <span className="text-sm text-gray-700">
                  {t('i765_section_physical_same_label')}
                </span>
              </label>
              {!formData.sameAddress && (
                <div className="space-y-3 bg-gray-50 p-4 rounded">
                  <div className="grid grid-cols-12 gap-2">
                    <div className="col-span-8">
                      <label className="text-xs font-bold text-gray-500">
                        {t('i765_label_street')}
                      </label>
                      <input
                        className="w-full p-2 border rounded bg-white text-gray-900 placeholder-gray-400"
                        value={formData.physAddress}
                        onChange={(e) => setFormData({ ...formData, physAddress: e.target.value })}
                      />
                    </div>
                    <div className="col-span-4">
                      <label className="text-xs font-bold text-gray-500">
                        {t('i765_label_apt_line')}
                      </label>
                      <div className="flex gap-1">
                        <select
                          className="w-16 p-2 border rounded text-xs bg-white text-gray-900"
                          value={formData.physAptType || ''}
                          onChange={(e) => setFormData({ ...formData, physAptType: e.target.value as 'apt' | 'ste' | 'flr' })}
                        >
                          <option value="">{t('i765_label_apt_line')}</option>
                          <option value="apt">{t('i765_option_apt')}</option>
                          <option value="ste">{t('i765_option_ste')}</option>
                          <option value="flr">{t('i765_option_flr')}</option>
                        </select>
                        <input
                          className="flex-1 p-2 border rounded bg-white text-gray-900 placeholder-gray-400"
                          placeholder={t('i765_placeholder_apt_number')}
                          value={formData.physApt}
                          onChange={(e) => setFormData({ ...formData, physApt: e.target.value })}
                        />
                      </div>
                    </div>
                  </div>
                  <div className="grid grid-cols-12 gap-2">
                    <div className="col-span-5">
                      <label className="text-xs font-bold text-gray-500">
                        {t('i765_label_city')}
                      </label>
                      <input
                        className="w-full p-2 border rounded bg-white text-gray-900 placeholder-gray-400"
                        value={formData.physCity}
                        onChange={(e) => setFormData({ ...formData, physCity: e.target.value })}
                      />
                    </div>
                    <div className="col-span-3">
                      <label className="text-xs font-bold text-gray-500">
                        {t('i765_label_state')}
                      </label>
                      <input
                        className="w-full p-2 border rounded bg-white text-gray-900 placeholder-gray-400"
                        maxLength={2}
                        value={formData.physState}
                        onChange={(e) => setFormData({ ...formData, physState: e.target.value.toUpperCase() })}
                      />
                    </div>
                    <div className="col-span-4">
                      <label className="text-xs font-bold text-gray-500">
                        {t('i765_label_zip')}
                      </label>
                      <input
                        className="w-full p-2 border rounded bg-white text-gray-900 placeholder-gray-400"
                        maxLength={5}
                        value={formData.physZip}
                        onChange={(e) => setFormData({ ...formData, physZip: e.target.value })}
                      />
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* DEMOGRAPHICS */}
          <div className="border-b pb-4">
            <h2 className="font-semibold text-gray-700 mb-3">
              {t('i765_section_other_info_title')}
            </h2>
            <div className="space-y-3">
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="text-xs font-bold text-gray-500 flex items-center">
                    {t('i765_label_a_number')}
                    <Tooltip type="aNumber" />
                  </label>
                  <MaskedInput
                    mask="A-999-999-999"
                    maskChar={null}
                    className="w-full p-2 border rounded uppercase"
                    placeholder="A-000-000-000"
                    value={formData.aNumber}
                    onChange={(e) => setFormData({ ...formData, aNumber: e.target.value.toUpperCase() })}
                  />
                </div>
                <div>
                  <label className="text-xs font-bold text-gray-500">
                    {t('i765_label_uscis_account')}
                  </label>
                  <input
                    className="w-full p-2 border rounded"
                    value={formData.uscisAccount}
                    onChange={(e) => setFormData({ ...formData, uscisAccount: e.target.value })}
                  />
                </div>
              </div>
              <div>
                <label className="text-xs font-bold text-gray-500 mb-2 block">
                  {t('i765_label_sex')}
                </label>
                <div className="flex gap-4">
                  <label className="flex items-center gap-2 cursor-pointer">
                    <input
                      type="radio"
                      name="gender"
                      value="male"
                      checked={formData.gender === 'male'}
                      onChange={(e) => setFormData({ ...formData, gender: 'male' })}
                      className="w-4 h-4"
                    />
                    <span className="text-sm">{t('i765_option_male')}</span>
                  </label>
                  <label className="flex items-center gap-2 cursor-pointer">
                    <input
                      type="radio"
                      name="gender"
                      value="female"
                      checked={formData.gender === 'female'}
                      onChange={(e) => setFormData({ ...formData, gender: 'female' })}
                      className="w-4 h-4"
                    />
                    <span className="text-sm">{t('i765_option_female')}</span>
                  </label>
                </div>
              </div>
              <div>
                <label className="text-xs font-bold text-gray-500 mb-2 block">
                  {t('i765_label_marital_status')}
                </label>
                <div className="grid grid-cols-2 gap-2">
                  <label className="flex items-center gap-2 cursor-pointer">
                    <input
                      type="radio"
                      name="maritalStatus"
                      value="single"
                      checked={formData.maritalStatus === 'single'}
                      onChange={(e) => setFormData({ ...formData, maritalStatus: 'single' })}
                      className="w-4 h-4"
                    />
                    <span className="text-sm">{t('i765_option_single')}</span>
                  </label>
                  <label className="flex items-center gap-2 cursor-pointer">
                    <input
                      type="radio"
                      name="maritalStatus"
                      value="married"
                      checked={formData.maritalStatus === 'married'}
                      onChange={(e) => setFormData({ ...formData, maritalStatus: 'married' })}
                      className="w-4 h-4"
                    />
                    <span className="text-sm">{t('i765_option_married')}</span>
                  </label>
                  <label className="flex items-center gap-2 cursor-pointer">
                    <input
                      type="radio"
                      name="maritalStatus"
                      value="divorced"
                      checked={formData.maritalStatus === 'divorced'}
                      onChange={(e) => setFormData({ ...formData, maritalStatus: 'divorced' })}
                      className="w-4 h-4"
                    />
                    <span className="text-sm">{t('i765_option_divorced')}</span>
                  </label>
                  <label className="flex items-center gap-2 cursor-pointer">
                    <input
                      type="radio"
                      name="maritalStatus"
                      value="widowed"
                      checked={formData.maritalStatus === 'widowed'}
                      onChange={(e) => setFormData({ ...formData, maritalStatus: 'widowed' })}
                      className="w-4 h-4"
                    />
                    <span className="text-sm">{t('i765_option_widowed')}</span>
                  </label>
                </div>
              </div>
              <div>
                <label className="text-xs font-bold text-gray-500 mb-2 block">
                  {t('i765_label_prev_filed')}
                </label>
                <div className="flex gap-4">
                  <label className="flex items-center gap-2 cursor-pointer">
                    <input
                      type="radio"
                      name="prevFiled"
                      value="yes"
                      checked={formData.prevFiled === true}
                      onChange={() => setFormData({ ...formData, prevFiled: true })}
                      className="w-4 h-4"
                    />
                    <span className="text-sm">{t('i765_yes')}</span>
                  </label>
                  <label className="flex items-center gap-2 cursor-pointer">
                    <input
                      type="radio"
                      name="prevFiled"
                      value="no"
                      checked={formData.prevFiled === false}
                      onChange={() => setFormData({ ...formData, prevFiled: false })}
                      className="w-4 h-4"
                    />
                    <span className="text-sm">{t('i765_no')}</span>
                  </label>
                </div>
              </div>
              <div>
                <label className="text-xs font-bold text-gray-500 mb-2 block">
                  {t('i765_label_ssa_issued')}
                </label>
                <div className="flex gap-4 mb-2">
                  <label className="flex items-center gap-2 cursor-pointer">
                    <input
                      type="radio"
                      name="hasSSN"
                      value="yes"
                      checked={formData.hasSSN === true}
                      onChange={() => setFormData({ ...formData, hasSSN: true })}
                      className="w-4 h-4"
                    />
                    <span className="text-sm">{t('i765_yes')}</span>
                  </label>
                  <label className="flex items-center gap-2 cursor-pointer">
                    <input
                      type="radio"
                      name="hasSSN"
                      value="no"
                      checked={formData.hasSSN === false}
                      onChange={() => setFormData({ ...formData, hasSSN: false })}
                      className="w-4 h-4"
                    />
                    <span className="text-sm">{t('i765_no')}</span>
                  </label>
                </div>
                {formData.hasSSN === true && (
                  <div>
                    <label className="text-xs font-bold text-gray-500 flex items-center">
                      {t('i765_label_ssn')}
                      <Tooltip type="ssn" />
                    </label>
                    <MaskedInput
                      mask="999-99-9999"
                      maskChar="_"
                      className="w-full p-2 border rounded"
                      placeholder="000-00-0000"
                      value={formData.ssn}
                      onChange={(e) => setFormData({ ...formData, ssn: e.target.value })}
                    />
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* SSN APPLICATION */}
          <div className="border-b pb-4">
            <h2 className="font-semibold text-gray-700 mb-3">
              {t('i765_label_ssn_app')}
            </h2>
            <div className="space-y-3">
              <div>
                <label className="text-xs font-bold text-gray-500 mb-2 block">
                  {t('i765_label_wants_ssn')}
                </label>
                <div className="flex gap-4">
                  <label className="flex items-center gap-2 cursor-pointer">
                    <input
                      type="radio"
                      name="wantsSSN"
                      value="yes"
                      checked={formData.wantsSSN === true}
                      onChange={() => setFormData({ ...formData, wantsSSN: true, consentSSN: true })}
                      className="w-4 h-4"
                    />
                    <span className="text-sm">{t('i765_yes')}</span>
                  </label>
                  <label className="flex items-center gap-2 cursor-pointer">
                    <input
                      type="radio"
                      name="wantsSSN"
                      value="no"
                      checked={formData.wantsSSN === false}
                      onChange={() => setFormData({ ...formData, wantsSSN: false, consentSSN: false })}
                      className="w-4 h-4"
                    />
                    <span className="text-sm">{t('i765_no')}</span>
                  </label>
                </div>
              </div>
              {formData.wantsSSN === true && (
                <div className="bg-gray-50 p-4 rounded space-y-3">
                  <p className="text-xs text-gray-600">If you want a Social Security card, provide your parents' names:</p>
                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="text-xs font-bold text-gray-500">Father's Last Name</label>
                      <input
                        className="w-full p-2 border rounded"
                        value={formData.fatherLastName}
                        onChange={(e) => setFormData({ ...formData, fatherLastName: e.target.value })}
                      />
                    </div>
                    <div>
                      <label className="text-xs font-bold text-gray-500">Father's First Name</label>
                      <input
                        className="w-full p-2 border rounded"
                        value={formData.fatherFirstName}
                        onChange={(e) => setFormData({ ...formData, fatherFirstName: e.target.value })}
                      />
                    </div>
                    <div>
                      <label className="text-xs font-bold text-gray-500">Mother's Last Name</label>
                      <input
                        className="w-full p-2 border rounded"
                        value={formData.motherLastName}
                        onChange={(e) => setFormData({ ...formData, motherLastName: e.target.value })}
                      />
                    </div>
                    <div>
                      <label className="text-xs font-bold text-gray-500">Mother's First Name</label>
                      <input
                        className="w-full p-2 border rounded"
                        value={formData.motherFirstName}
                        onChange={(e) => setFormData({ ...formData, motherFirstName: e.target.value })}
                      />
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* CITIZENSHIP */}
          <div className="border-b pb-4">
            <h2 className="font-semibold text-gray-700 mb-3">
              {t('i765_section_citizenship_title')}
            </h2>
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="text-xs font-bold text-gray-500">
                  {t('i765_label_country1')}
                </label>
                <input
                  className="w-full p-2 border rounded"
                  value={formData.countryCitizenship1}
                  onChange={(e) => setFormData({ ...formData, countryCitizenship1: e.target.value })}
                />
              </div>
              <div>
                <label className="text-xs font-bold text-gray-500">
                  {t('i765_label_country2')}
                </label>
                <input
                  className="w-full p-2 border rounded"
                  value={formData.countryCitizenship2}
                  onChange={(e) => setFormData({ ...formData, countryCitizenship2: e.target.value })}
                />
              </div>
            </div>
          </div>

          {/* BIRTH INFO */}
          <div className="border-b pb-4">
            <h2 className="font-semibold text-gray-700 mb-3">
              {t('i765_section_birth_title')}
            </h2>
            <div className="space-y-3">
              <div className="grid grid-cols-3 gap-3">
                <div>
                  <label className="text-xs font-bold text-gray-500">
                    {t('i765_label_birth_city')}
                  </label>
                  <input
                    className="w-full p-2 border rounded"
                    value={formData.birthCity}
                    onChange={(e) => setFormData({ ...formData, birthCity: e.target.value })}
                  />
                </div>
                <div>
                  <label className="text-xs font-bold text-gray-500">
                    {t('i765_label_birth_province')}
                  </label>
                  <input
                    className="w-full p-2 border rounded"
                    value={formData.birthProvince}
                    onChange={(e) => setFormData({ ...formData, birthProvince: e.target.value })}
                  />
                </div>
                <div>
                  <label className="text-xs font-bold text-gray-500">
                    {t('i765_label_birth_country')}
                  </label>
                  <input
                    className="w-full p-2 border rounded"
                    value={formData.birthCountry}
                    onChange={(e) => setFormData({ ...formData, birthCountry: e.target.value })}
                  />
                </div>
              </div>
              <div>
                <label className="text-xs font-bold text-gray-500">
                  {t('i765_label_birth_dob')}
                </label>
                <MaskedInput
                  mask="99/99/9999"
                  maskChar={null}
                  className="w-full p-2 border rounded"
                  placeholder="01/15/1990"
                  value={formData.dob}
                  onChange={(e) => setFormData({ ...formData, dob: e.target.value })}
                />
              </div>
            </div>
          </div>

          {/* ARRIVAL INFO */}
          <div className="border-b pb-4">
            <h2 className="font-semibold text-gray-700 mb-3">
              {t('i765_section_arrival_title')}
            </h2>
            <div className="space-y-3">
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="text-xs font-bold text-gray-500 flex items-center">
                    {t('i765_label_i94')}
                    <Tooltip type="i94" />
                  </label>
                  <input
                    className="w-full p-2 border rounded bg-white text-gray-900 placeholder-gray-400"
                    value={formData.i94Number}
                    onChange={(e) => setFormData({ ...formData, i94Number: e.target.value })}
                  />
                </div>
                <div>
                  <label className="text-xs font-bold text-gray-500 flex items-center">
                    {t('i765_label_passport_number')}
                    <Tooltip type="passport" />
                  </label>
                  <input
                    className="w-full p-2 border rounded bg-white text-gray-900 placeholder-gray-400"
                    value={formData.passportNumber}
                    onChange={(e) => setFormData({ ...formData, passportNumber: e.target.value })}
                  />
                </div>
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="text-xs font-bold text-gray-500">
                    {t('i765_label_travel_doc')}
                  </label>
                  <input
                    className="w-full p-2 border rounded bg-white text-gray-900 placeholder-gray-400"
                    value={formData.travelDocNumber}
                    onChange={(e) => setFormData({ ...formData, travelDocNumber: e.target.value })}
                  />
                </div>
                <div>
                  <label className="text-xs font-bold text-gray-500">
                    {t('i765_label_passport_country')}
                  </label>
                  <input
                    className="w-full p-2 border rounded bg-white text-gray-900 placeholder-gray-400"
                    value={formData.passportCountry}
                    onChange={(e) => setFormData({ ...formData, passportCountry: e.target.value })}
                  />
                </div>
              </div>
              <div>
                <label className="text-xs font-bold text-gray-500">
                  {t('i765_label_passport_exp')}
                </label>
                <MaskedInput
                  mask="99/99/9999"
                  maskChar={null}
                  className="w-full p-2 border rounded bg-white text-gray-900 placeholder-gray-400"
                  placeholder="01/15/2030"
                  value={formData.passportExpiration}
                  onChange={(e) => setFormData({ ...formData, passportExpiration: e.target.value })}
                />
              </div>
              <div>
                <label className="text-xs font-bold text-gray-500">
                  {t('i765_label_last_arrival_date')}
                </label>
                <MaskedInput
                  mask="99/99/9999"
                  maskChar={null}
                  className="w-full p-2 border rounded bg-white text-gray-900 placeholder-gray-400"
                  placeholder="01/15/2020"
                  value={formData.lastArrivalDate}
                  onChange={(e) => setFormData({ ...formData, lastArrivalDate: e.target.value })}
                />
              </div>
              <div>
                <label className="text-xs font-bold text-gray-500">
                  {t('i765_label_last_arrival_place')}
                </label>
                <input
                  className="w-full p-2 border rounded bg-white text-gray-900 placeholder-gray-400"
                  placeholder="JFK Airport, New York"
                  value={formData.lastArrivalPlace}
                  onChange={(e) => setFormData({ ...formData, lastArrivalPlace: e.target.value })}
                />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="text-xs font-bold text-gray-500">
                    {t('i765_label_status_last_arrival')}
                  </label>
                  <input
                    className="w-full p-2 border rounded bg-white text-gray-900 placeholder-gray-400"
                    placeholder="B-2 visitor, F-1 student, etc."
                    value={formData.statusLastArrival}
                    onChange={(e) => setFormData({ ...formData, statusLastArrival: e.target.value })}
                  />
                </div>
                <div>
                  <label className="text-xs font-bold text-gray-500">
                    {t('i765_label_status_current')}
                  </label>
                  <input
                    className="w-full p-2 border rounded bg-white text-gray-900 placeholder-gray-400"
                    placeholder="B-2 visitor, F-1 student, etc."
                    value={formData.statusCurrent}
                    onChange={(e) => setFormData({ ...formData, statusCurrent: e.target.value })}
                  />
                </div>
              </div>
              <div>
                <label className="text-xs font-bold text-gray-500">
                  {t('i765_label_sevis')}
                </label>
                <input
                  className="w-full p-2 border rounded bg-white text-gray-900 placeholder-gray-400"
                  value={formData.sevisNumber}
                  onChange={(e) => setFormData({ ...formData, sevisNumber: e.target.value })}
                />
              </div>
            </div>
          </div>

          {/* ELIGIBILITY CATEGORY */}
          <div className="border-b pb-4">
            <h2 className="font-semibold text-gray-700 mb-3 flex items-center gap-2">
              {t('i765_section_eligibility_title')}
              <Tooltip type="eligibility" />
            </h2>
            <p className="text-xs text-gray-500 mb-3">
              {t('i765_section_eligibility_helper')}
            </p>
            <div className="grid grid-cols-3 gap-3">
              <div>
                <label className="text-xs font-bold text-gray-500">Category 1</label>
                <input
                  className="w-full p-2 border rounded"
                  placeholder="a"
                  maxLength={1}
                  value={formData.category1}
                  onChange={(e) => setFormData({ ...formData, category1: e.target.value })}
                />
              </div>
              <div>
                <label className="text-xs font-bold text-gray-500">Category 2</label>
                <input
                  className="w-full p-2 border rounded"
                  placeholder="8"
                  maxLength={2}
                  value={formData.category2}
                  onChange={(e) => setFormData({ ...formData, category2: e.target.value })}
                />
              </div>
              <div>
                <label className="text-xs font-bold text-gray-500">Category 3 (if applicable)</label>
                <input
                  className="w-full p-2 border rounded"
                  placeholder="iii"
                  value={formData.category3}
                  onChange={(e) => setFormData({ ...formData, category3: e.target.value })}
                />
              </div>
            </div>
          </div>

          {/* PART 3: APPLICANT STATEMENT */}
          <div className="border-b pb-4">
            <h2 className="font-semibold text-gray-700 mb-3">
              {t('i765_part3_title')}
            </h2>
            <div className="space-y-3">
              <div>
                <label className="text-xs font-bold text-gray-500 mb-2 block">
                  {t('i765_part3_q_read_english')}
                </label>
                <div className="flex gap-4">
                  <label className="flex items-center gap-2 cursor-pointer">
                    <input
                      type="radio"
                      name="speaksEnglish"
                      value="yes"
                      checked={formData.speaksEnglish === true}
                      onChange={() => setFormData({ ...formData, speaksEnglish: true })}
                      className="w-4 h-4"
                    />
                    <span className="text-sm">
                      {t('i765_part3_opt_read_yes')}
                    </span>
                  </label>
                  <label className="flex items-center gap-2 cursor-pointer">
                    <input
                      type="radio"
                      name="speaksEnglish"
                      value="no"
                      checked={formData.speaksEnglish === false}
                      onChange={() => setFormData({ ...formData, speaksEnglish: false })}
                      className="w-4 h-4"
                    />
                    <span className="text-sm">
                      {t('i765_part3_opt_read_no')}
                    </span>
                  </label>
                </div>
              </div>
              {formData.speaksEnglish === false && (
                <div>
                  <label className="text-xs font-bold text-gray-500">
                    {t('i765_part3_label_interp_language')}
                  </label>
                  <input
                    className="w-full p-2 border rounded"
                    placeholder="Spanish, Chinese, etc."
                    value={formData.interpreterLanguage}
                    onChange={(e) => setFormData({ ...formData, interpreterLanguage: e.target.value })}
                  />
                </div>
              )}
              <div>
                <label className="flex items-center gap-2 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={formData.hasPreparer}
                    onChange={(e) => setFormData({ ...formData, hasPreparer: e.target.checked })}
                    className="w-4 h-4"
                  />
                  <span className="text-sm text-gray-700">
                    {t('i765_part3_helped_title')}
                  </span>
                </label>
                {formData.hasPreparer && (
                  <div className="mt-2">
                    <label className="text-xs font-bold text-gray-500">Preparer's Name</label>
                    <input
                      className="w-full p-2 border rounded"
                      value={formData.preparerName}
                      onChange={(e) => setFormData({ ...formData, preparerName: e.target.value })}
                    />
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* CONTACT INFO */}
          <div className="border-b pb-4">
            <h2 className="font-semibold text-gray-700 mb-3">
              {t('i765_section_contact_title')}
            </h2>
            <div className="space-y-3">
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="text-xs font-bold text-gray-500">
                    {t('i765_label_daytime_phone')}
                  </label>
                  <input
                    className="w-full p-2 border rounded bg-white text-gray-900 placeholder-gray-400"
                    placeholder="(555) 123-4567"
                    value={formData.daytimePhone}
                    onChange={(e) => setFormData({ ...formData, daytimePhone: e.target.value })}
                  />
                </div>
                <div>
                  <label className="text-xs font-bold text-gray-500">
                    {t('i765_label_mobile_phone')}
                  </label>
                  <input
                    className="w-full p-2 border rounded bg-white text-gray-900 placeholder-gray-400"
                    placeholder="(555) 123-4567"
                    value={formData.mobilePhone}
                    onChange={(e) => setFormData({ ...formData, mobilePhone: e.target.value })}
                  />
                </div>
              </div>
              <div>
                <label className="text-xs font-bold text-gray-500">
                  {t('i765_label_email')}
                </label>
                <input
                  type="email"
                  className="w-full p-2 border rounded bg-white text-gray-900 placeholder-gray-400"
                  placeholder="your.email@example.com"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                />
              </div>
              <label className="flex items-center gap-2 cursor-pointer">
                <input
                  type="checkbox"
                  checked={formData.abcSettlement}
                  onChange={(e) => setFormData({ ...formData, abcSettlement: e.target.checked })}
                  className="w-4 h-4"
                />
                <span className="text-sm text-gray-700">
                  {t('i765_abc_checkbox')}
                </span>
              </label>
            </div>
          </div>

          {/* PERMISSION CHECKBOX */}
          <div className="flex items-start gap-2 p-4 bg-yellow-50 rounded">
            <input
              type="checkbox"
              checked={formData.isPermissionAccepted}
              onChange={(e) => setFormData({ ...formData, isPermissionAccepted: e.target.checked })}
              className="w-5 h-5 mt-0.5"
            />
            <span className="text-xs text-gray-800">
              {t('i765_permission_checkbox')}
            </span>
          </div>

          {/* Debug Mode Toggle (Development Only) */}
          {process.env.NODE_ENV === 'development' && (
            <div className="flex items-center gap-2 p-3 bg-purple-50 rounded border border-purple-200">
              <input
                type="checkbox"
                id="debug-mode"
                checked={debugMode}
                onChange={(e) => setDebugMode(e.target.checked)}
                className="w-4 h-4"
              />
              <label htmlFor="debug-mode" className="text-xs text-purple-900 cursor-pointer">
                <strong>{t('i765_debug_label')}</strong>
              </label>
            </div>
          )}

          {/* PREVIEW/REVIEW SECTION */}
          <div className="border-t pt-4 mt-4">
            <div className="flex gap-2 mb-2">
              <button
                type="button"
                onClick={() => setShowPreview(!showPreview)}
                className="flex-1 bg-gray-100 hover:bg-gray-200 text-gray-700 font-semibold py-2 px-4 rounded transition-colors flex items-center justify-between"
              >
                <span>
                  📋 {showPreview ? t('i765_preview_toggle_hide') : t('i765_preview_toggle_show')}
                </span>
                <span className="text-lg">{showPreview ? '▲' : '▼'}</span>
              </button>
              <button
                type="button"
                onClick={inspectPdfFields}
                disabled={inspecting}
                className="bg-blue-100 hover:bg-blue-200 text-blue-700 font-semibold py-2 px-4 rounded transition-colors disabled:opacity-50"
              >
                {inspecting ? t('i765_preview_inspecting') : t('i765_preview_inspect_button')}
              </button>
            </div>

            {showPreview && (
              <div className="mt-4 p-4 bg-gray-50 rounded-lg border border-gray-200 max-h-96 overflow-y-auto">
                <h3 className="font-bold text-gray-800 mb-3 text-sm">
                  {t('i765_preview_data_title')}
                </h3>
                <div className="space-y-2 text-xs font-mono">
                  {/* Part 1 */}
                  <div className="bg-white p-2 rounded border">
                    <strong className="text-blue-600">Part 1 - Reason:</strong>{' '}
                    <span className="text-gray-700">
                      {formData.reason === 'initial' && 'Initial permission'}
                      {formData.reason === 'replacement' && 'Replacement'}
                      {formData.reason === 'renewal' && 'Renewal'}
                    </span>
                  </div>

                  {/* Part 2 - Names */}
                  <div className="bg-white p-2 rounded border">
                    <strong className="text-blue-600">Part 2 - Name:</strong>{' '}
                    <span className="text-gray-700">
                      {formData.firstName || '(empty)'} {formData.middleName || ''} {formData.lastName || '(empty)'}
                    </span>
                  </div>

                  {formData.hasOtherNames && (
                    <div className="bg-white p-2 rounded border">
                      <strong className="text-blue-600">Other Names:</strong>{' '}
                      <span className="text-gray-700">
                        {formData.otherName1First || formData.otherName1Last
                          ? `${formData.otherName1First} ${formData.otherName1Last}`
                          : '(empty)'}
                        {formData.otherName2First || formData.otherName2Last
                          ? `, ${formData.otherName2First} ${formData.otherName2Last}`
                          : ''}
                      </span>
                    </div>
                  )}

                  {/* Address */}
                  {(formData.address || formData.city || formData.state || formData.zip) && (
                    <div className="bg-white p-2 rounded border">
                      <strong className="text-blue-600">Mailing Address:</strong>{' '}
                      <span className="text-gray-700">
                        {formData.address || ''} {formData.apt ? `Apt ${formData.apt}` : ''} {formData.city || ''}{' '}
                        {formData.state || ''} {formData.zip || ''}
                      </span>
                    </div>
                  )}

                  {!formData.sameAddress && (formData.physAddress || formData.physCity) && (
                    <div className="bg-white p-2 rounded border">
                      <strong className="text-blue-600">Physical Address:</strong>{' '}
                      <span className="text-gray-700">
                        {formData.physAddress || ''} {formData.physCity || ''} {formData.physState || ''}{' '}
                        {formData.physZip || ''}
                      </span>
                    </div>
                  )}

                  {/* Demographics */}
                  {(formData.aNumber || formData.gender || formData.maritalStatus) && (
                    <div className="bg-white p-2 rounded border">
                      <strong className="text-blue-600">Demographics:</strong>{' '}
                      <span className="text-gray-700">
                        {formData.aNumber && `A-Number: ${formData.aNumber} `}
                        {formData.gender && `Gender: ${formData.gender} `}
                        {formData.maritalStatus && `Status: ${formData.maritalStatus}`}
                      </span>
                    </div>
                  )}

                  {formData.hasSSN === true && formData.ssn && (
                    <div className="bg-white p-2 rounded border">
                      <strong className="text-blue-600">SSN:</strong>{' '}
                      <span className="text-gray-700">{formData.ssn}</span>
                    </div>
                  )}

                  {/* SSN Application */}
                  {formData.wantsSSN === true && (
                    <div className="bg-white p-2 rounded border">
                      <strong className="text-blue-600">SSN Card Request:</strong>{' '}
                      <span className="text-gray-700">
                        Yes - Father: {formData.fatherFirstName} {formData.fatherLastName}, Mother:{' '}
                        {formData.motherFirstName} {formData.motherLastName}
                      </span>
                    </div>
                  )}

                  {/* Birth Info */}
                  {(formData.birthCity || formData.birthCountry || formData.dob) && (
                    <div className="bg-white p-2 rounded border">
                      <strong className="text-blue-600">Birth Info:</strong>{' '}
                      <span className="text-gray-700">
                        {formData.birthCity || ''} {formData.birthProvince || ''} {formData.birthCountry || ''} DOB:{' '}
                        {formData.dob || '(empty)'}
                      </span>
                    </div>
                  )}

                  {/* Arrival Info */}
                  {(formData.i94Number || formData.passportNumber || formData.lastArrivalDate) && (
                    <div className="bg-white p-2 rounded border">
                      <strong className="text-blue-600">Arrival Info:</strong>{' '}
                      <span className="text-gray-700">
                        I-94: {formData.i94Number || '(empty)'} Passport: {formData.passportNumber || '(empty)'} Arrival:{' '}
                        {formData.lastArrivalDate || '(empty)'}
                      </span>
                    </div>
                  )}

                  {/* Eligibility */}
                  {(formData.category1 || formData.category2 || formData.category3) && (
                    <div className="bg-white p-2 rounded border">
                      <strong className="text-blue-600">Eligibility Category:</strong>{' '}
                      <span className="text-gray-700">
                        ({formData.category1 || '_'})({formData.category2 || '_'})({formData.category3 || '_'})
                      </span>
                    </div>
                  )}

                  {/* Contact */}
                  {(formData.daytimePhone || formData.mobilePhone || formData.email) && (
                    <div className="bg-white p-2 rounded border">
                      <strong className="text-blue-600">Contact:</strong>{' '}
                      <span className="text-gray-700">
                        Phone: {formData.daytimePhone || '(empty)'} Mobile: {formData.mobilePhone || '(empty)'} Email:{' '}
                        {formData.email || '(empty)'}
                      </span>
                    </div>
                  )}

                  {/* Applicant Statement */}
                  <div className="bg-white p-2 rounded border">
                    <strong className="text-blue-600">Applicant Statement:</strong>{' '}
                    <span className="text-gray-700">
                      {formData.speaksEnglish ? 'Reads English' : `Needs Interpreter (${formData.interpreterLanguage || 'language not specified'})`}
                      {formData.hasPreparer && `, Has Preparer: ${formData.preparerName || '(name not provided)'}`}
                    </span>
                  </div>

                  {/* Empty Fields Warning */}
                  {!formData.firstName && !formData.lastName && (
                    <div className="bg-yellow-50 p-2 rounded border border-yellow-300">
                      <strong className="text-yellow-800">⚠️ Warning:</strong>{' '}
                      <span className="text-yellow-700">No name fields filled. PDF will be mostly empty.</span>
                    </div>
                  )}
                </div>

                {/* PDF Field Mapping Preview */}
                <div className="mt-4 pt-4 border-t border-gray-300">
                  <h3 className="font-bold text-gray-800 mb-3 text-sm">
                    {t('i765_preview_pdf_fields_title')}
                  </h3>
                  <div className="space-y-1 text-xs font-mono bg-gray-900 text-green-400 p-3 rounded overflow-x-auto">
                    {/* Part 1 */}
                    {formData.reason && (
                      <div>
                        <span className="text-gray-500">CheckBox:</span>{' '}
                        <span className="text-yellow-300">
                          CheckBox-reason{formData.reason === 'initial' ? 'Initial' : formData.reason === 'replacement' ? 'Replacement' : 'Renewal'}-page1-part1_1{formData.reason === 'renewal' ? 'b' : formData.reason === 'replacement' ? 'b' : 'a'}
                        </span>
                      </div>
                    )}

                    {/* Part 2 - Names */}
                    {formData.lastName && (
                      <div>
                        <span className="text-gray-500">TextField:</span>{' '}
                        <span className="text-yellow-300">Text-last_name-page1-part2_1a</span> → "{formData.lastName}"
                      </div>
                    )}
                    {formData.firstName && (
                      <div>
                        <span className="text-gray-500">TextField:</span>{' '}
                        <span className="text-yellow-300">Text-first_name-page1-part2_1b</span> → "{formData.firstName}"
                      </div>
                    )}
                    {formData.middleName && (
                      <div>
                        <span className="text-gray-500">TextField:</span>{' '}
                        <span className="text-yellow-300">Text-middle_name-page1-part2_1c</span> → "{formData.middleName}"
                      </div>
                    )}

                    {/* Other Names */}
                    {formData.hasOtherNames && formData.otherName1First && (
                      <div>
                        <span className="text-gray-500">TextField:</span>{' '}
                        <span className="text-yellow-300">Text-first_name-page1-part2_2b</span> → "{formData.otherName1First}"
                      </div>
                    )}

                    {/* Address */}
                    {formData.address && (
                      <div>
                        <span className="text-gray-500">TextField:</span>{' '}
                        <span className="text-yellow-300">Text-address-page2-part2_5b</span> → "{formData.address}"
                      </div>
                    )}
                    {formData.city && (
                      <div>
                        <span className="text-gray-500">TextField:</span>{' '}
                        <span className="text-yellow-300">Text-city-page2-part2_5d</span> → "{formData.city}"
                      </div>
                    )}
                    {formData.state && (
                      <div>
                        <span className="text-gray-500">TextField:</span>{' '}
                        <span className="text-yellow-300">Text-state-page2-part2_5e</span> → "{formData.state}"
                      </div>
                    )}
                    {formData.zip && (
                      <div>
                        <span className="text-gray-500">TextField:</span>{' '}
                        <span className="text-yellow-300">Text-zip-page2-part2_5e</span> → "{formData.zip}"
                      </div>
                    )}

                    {/* A-Number */}
                    {formData.aNumber && (
                      <div>
                        <span className="text-gray-500">TextField:</span>{' '}
                        <span className="text-yellow-300">Text-aNumber-page2-part2_8</span> → "{formData.aNumber}"
                      </div>
                    )}

                    {/* Eligibility */}
                    {(formData.category1 || formData.category2 || formData.category3) && (
                      <>
                        {formData.category1 && (
                          <div>
                            <span className="text-gray-500">TextField:</span>{' '}
                            <span className="text-yellow-300">Text-category1-page3-part2_27</span> → "{formData.category1}"
                          </div>
                        )}
                        {formData.category2 && (
                          <div>
                            <span className="text-gray-500">TextField:</span>{' '}
                            <span className="text-yellow-300">Text-category2-page3-part2_27</span> → "{formData.category2}"
                          </div>
                        )}
                        {formData.category3 && (
                          <div>
                            <span className="text-gray-500">TextField:</span>{' '}
                            <span className="text-yellow-300">Text-category3-page3-part2_27</span> → "{formData.category3}"
                          </div>
                        )}
                      </>
                    )}

                    {/* Contact */}
                    {formData.daytimePhone && (
                      <div>
                        <span className="text-gray-500">TextField:</span>{' '}
                        <span className="text-yellow-300">Text-appDaytimePhone-page4-part3_3</span> → "{formData.daytimePhone}"
                      </div>
                    )}

                    <div className="mt-2 pt-2 border-t border-gray-700 text-gray-500 text-[10px]">
                      💡 <strong>Tip:</strong> Enable Debug Mode and check browser console (F12) to see all field operations
                    </div>
                  </div>
                </div>

                {/* PDF Field Inspector Results */}
                {pdfFields.length > 0 && (
                  <div className="mt-4 pt-4 border-t border-gray-300">
                    <h3 className="font-bold text-gray-800 mb-3 text-sm">
                      🔍 Actual PDF Fields Found ({pdfFields.length} total):
                    </h3>
                    <div className="space-y-1 text-xs font-mono bg-blue-50 text-blue-900 p-3 rounded max-h-64 overflow-y-auto border border-blue-200">
                      {pdfFields.map((field, idx) => (
                        <div key={idx} className="flex gap-2">
                          <span className="text-blue-600 font-semibold min-w-[80px]">{field.type}:</span>
                          <span className="text-blue-800 break-all">{field.name}</span>
                        </div>
                      ))}
                    </div>
                    <p className="text-xs text-gray-600 mt-2">
                      ⚠️ Compare these with the field names above. If they don't match, the PDF won't fill correctly.
                    </p>
                  </div>
                )}
              </div>
            )}
          </div>

          {/* REVIEW CARD - Safety Gate Before Download */}
          <ReviewCard data={formData} />

          <button
            onClick={handleDownload}
            disabled={loading || !formData.isPermissionAccepted}
            className="w-full bg-blue-600 text-white font-bold py-3 rounded hover:bg-blue-700 disabled:bg-gray-400 disabled:cursor-not-allowed mt-4"
          >
        {loading ? 'Generating PDF...' : t('i765_download_button')}
          </button>

          <p className="text-[11px] text-gray-400 mt-2">
            {t('i765_privacy_footer')}
          </p>
        </div>
      </div>

      {/* PDF Preview Modal */}
      {showPdfPreview && pdfPreviewUrl && (
        <div className="fixed inset-0 bg-black bg-opacity-75 z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-lg shadow-2xl w-full max-w-6xl h-[90vh] flex flex-col">
            {/* Header */}
            <div className="flex items-center justify-between p-4 border-b border-gray-200">
              <h2 className="text-xl font-bold text-gray-800">{t('i765_preview_modal_title')}</h2>
              <div className="flex gap-3">
                <button
                  onClick={() => {
                    setShowPdfPreview(false);
                    if (pdfPreviewUrl) {
                      window.URL.revokeObjectURL(pdfPreviewUrl);
                      setPdfPreviewUrl(null);
                    }
                  }}
                  className="px-4 py-2 bg-gray-200 text-gray-700 rounded hover:bg-gray-300 transition-colors"
                >
                  {t('i765_preview_modal_back')}
                </button>
                <button
                  onClick={() => {
                    const link = document.createElement('a');
                    link.href = pdfPreviewUrl;
                    link.download = `I-765-${formData.lastName || 'form'}.pdf`;
                    link.click();
                  }}
                  className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700 transition-colors font-semibold"
                >
                  {t('i765_preview_modal_download')}
                </button>
              </div>
            </div>

            {/* PDF Viewer */}
            <div className="flex-1 overflow-auto bg-gray-100 p-4">
              <iframe
                src={pdfPreviewUrl}
                className="w-full h-full border border-gray-300 rounded bg-white"
                title="PDF Preview"
                style={{ minHeight: '600px' }}
              />
            </div>

            {/* Footer Instructions */}
            <div className="p-4 border-t border-gray-200 bg-gray-50">
              <p className="text-xs text-gray-600">
                {t('i765_preview_modal_warning')}
              </p>
            </div>
          </div>
        </div>
      )}
    </main>
  );
}
