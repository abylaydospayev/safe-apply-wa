'use client';

import { useEffect, useState } from 'react';

export default function DevTools({ setFormData }: { setFormData: any }) {
  const [isDev, setIsDev] = useState(false);

  useEffect(() => {
    // Only show on localhost
    if (window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1') {
      setIsDev(true);
    }
  }, []);

  if (!isDev) return null;

  const fillComplex = () => {
    const data = {
      // Part 1
      reason: 'initial' as const,
      
      // Part 2: Names
      firstName: 'Jane',
      middleName: 'Marie',
      lastName: 'Doe',
      hasOtherNames: true,
      otherName1First: 'Jane',
      otherName1Last: 'Smith',
      otherName1Middle: '',
      
      // Mailing Address
      careOf: 'John Doe',
      address: '123 Main St',
      aptType: 'apt' as const,
      apt: '4B',
      city: 'Seattle',
      state: 'WA',
      zip: '98101',
      
      // Physical Address (Different)
      sameAddress: false,
      physAddress: '456 Rural Rd',
      physApt: '2A',
      physAptType: 'apt' as const,
      physCity: 'Tacoma',
      physState: 'WA',
      physZip: '98401',
      
      // Demographics
      aNumber: 'A-123-456-789',
      uscisAccount: '123456789012',
      gender: 'female' as const,
      maritalStatus: 'married' as const,
      prevFiled: false,
      hasSSN: true,
      ssn: '123-45-6789',
      
      // SSN Application
      wantsSSN: true,
      consentSSN: true,
      fatherFirstName: 'Robert',
      fatherLastName: 'Doe',
      motherFirstName: 'Mary',
      motherLastName: 'Smith',
      
      // Citizenship
      countryCitizenship1: 'Mexico',
      countryCitizenship2: '',
      
      // Birth Info
      birthCity: 'Mexico City',
      birthProvince: 'DF',
      birthCountry: 'Mexico',
      dob: '01/15/1990',
      
      // Arrival Info
      i94Number: '12345678901',
      passportNumber: 'M1234567',
      travelDocNumber: '',
      passportCountry: 'Mexico',
      passportExpiration: '01/15/2030',
      lastArrivalDate: '01/15/2020',
      lastArrivalPlace: 'JFK Airport, New York',
      statusLastArrival: 'B-2 visitor',
      statusCurrent: 'F-1 student',
      sevisNumber: 'N1234567890',
      
      // Eligibility
      category1: 'c',
      category2: '3',
      category3: 'C',
      
      // Part 3: Applicant Statement
      speaksEnglish: false, // Triggers Interpreter
      interpreterLanguage: 'Spanish',
      hasPreparer: true, // Triggers Preparer
      preparerName: 'Abylay Engineer',
      
      // Contact Info
      daytimePhone: '(555) 123-4567',
      mobilePhone: '(555) 987-6543',
      email: 'jane.doe@example.com',
      abcSettlement: false,
      
      // Interpreter Info (conditional)
      interpreterFirstName: 'Pablo',
      interpreterLastName: 'Picasso',
      interpreterOrg: 'Community Center',
      interpreterAddress: '789 Interpreter St',
      interpreterApt: '5',
      interpreterAptType: 'apt' as const,
      interpreterCity: 'Seattle',
      interpreterState: 'WA',
      interpreterZip: '98102',
      interpreterPhoneDay: '(555) 111-2222',
      interpreterEmail: 'pablo@interpreter.org',
      
      // Preparer Info (conditional)
      preparerFirstName: 'Abylay',
      preparerLastName: 'Engineer',
      preparerBusiness: 'SafeApply',
      preparerAddress: '123 Tech St',
      preparerApt: '100',
      preparerAptType: 'ste' as const,
      preparerCity: 'Seattle',
      preparerState: 'WA',
      preparerZip: '98101',
      preparerPhone: '(555) 555-5555',
      preparerEmail: 'abylay@safeapply.org',
      preparerIsAttorney: false,
      
      // System
      isPermissionAccepted: true,
    };
    // Ensure all string fields are set (not undefined)
    const normalized = {
      ...data,
      // Fill in any missing string fields with empty strings
      otherName2First: data.otherName2First ?? '',
      otherName2Middle: data.otherName2Middle ?? '',
      otherName2Last: data.otherName2Last ?? '',
      careOf: data.careOf ?? '',
      apt: data.apt ?? '',
      physAddress: data.physAddress ?? '',
      physApt: data.physApt ?? '',
      uscisAccount: data.uscisAccount ?? '',
      ssn: data.ssn ?? '',
      countryCitizenship2: data.countryCitizenship2 ?? '',
      birthProvince: data.birthProvince ?? '',
      travelDocNumber: data.travelDocNumber ?? '',
      statusLastArrival: data.statusLastArrival ?? '',
      sevisNumber: data.sevisNumber ?? '',
      category3: data.category3 ?? '',
      interpreterLanguage: data.interpreterLanguage ?? '',
      preparerName: data.preparerName ?? '',
      mobilePhone: data.mobilePhone ?? '',
      email: data.email ?? '',
    };
    setFormData(normalized);
  };

  const fillSimple = () => {
    const data = {
      reason: 'renewal' as const,
      firstName: 'John',
      lastName: 'Smith',
      middleName: '',
      hasOtherNames: false,
      otherName1First: '',
      otherName1Middle: '',
      otherName1Last: '',
      otherName2First: '',
      otherName2Middle: '',
      otherName2Last: '',
      careOf: '',
      address: '456 Simple Ave',
      apt: '',
      aptType: undefined,
      city: 'Everett',
      state: 'WA',
      zip: '98201',
      sameAddress: true,
      physAddress: '',
      physApt: '',
      physAptType: undefined,
      physCity: '',
      physState: '',
      physZip: '',
      aNumber: 'A-987-654-321',
      uscisAccount: '',
      gender: 'male' as const,
      maritalStatus: 'single' as const,
      prevFiled: undefined,
      hasSSN: true,
      ssn: '987-65-4321',
      wantsSSN: false,
      consentSSN: undefined,
      fatherLastName: '',
      fatherFirstName: '',
      motherLastName: '',
      motherFirstName: '',
      countryCitizenship1: 'Canada',
      countryCitizenship2: '',
      birthCity: 'Toronto',
      birthProvince: '',
      birthCountry: 'Canada',
      dob: '05/20/1985',
      i94Number: '',
      passportNumber: '',
      travelDocNumber: '',
      passportCountry: '',
      passportExpiration: '',
      lastArrivalDate: '03/10/2019',
      lastArrivalPlace: 'Seattle',
      statusLastArrival: '',
      statusCurrent: 'H-1B worker',
      sevisNumber: '',
      category1: 'c',
      category2: '26',
      category3: '',
      speaksEnglish: true,
      interpreterLanguage: '',
      hasPreparer: false,
      preparerName: '',
      daytimePhone: '(425) 555-1234',
      mobilePhone: '',
      email: 'john@example.com',
      abcSettlement: false,
      isPermissionAccepted: true,
    };
    setFormData(data);
  };

  return (
    <div className="fixed bottom-4 right-4 bg-black text-white p-4 rounded-lg shadow-xl z-50 opacity-90 max-w-xs">
      <h3 className="font-bold text-xs mb-2 text-green-400">⚡ DEV TOOLS</h3>
      <div className="space-y-2">
        <button
          onClick={fillComplex}
          className="bg-gray-800 hover:bg-gray-700 text-white text-xs py-2 px-3 rounded border border-gray-600 w-full transition-colors"
        >
          Fill "Complex" Case
        </button>
        <button
          onClick={fillSimple}
          className="bg-gray-800 hover:bg-gray-700 text-white text-xs py-2 px-3 rounded border border-gray-600 w-full transition-colors"
        >
          Fill "Simple" Case
        </button>
        <button
          onClick={() => {
            localStorage.removeItem('i765_draft');
            alert('Draft cleared!');
          }}
          className="bg-red-900 hover:bg-red-800 text-white text-xs py-1 px-2 rounded border border-red-700 w-full transition-colors"
        >
          Clear Draft
        </button>
      </div>
    </div>
  );
}

