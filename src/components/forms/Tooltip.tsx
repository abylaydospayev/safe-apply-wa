'use client';

import { useState, useRef, useEffect } from 'react';
import { useLanguage } from '@/hooks/useLanguage';

type TooltipType = 'aNumber' | 'i94' | 'passport' | 'eligibility' | 'ssn';

type HelpContent = {
  title: string;
  body: JSX.Element;
};

const HELP_CONTENT_EN: Record<TooltipType, HelpContent> = {
  aNumber: {
    title: 'Alien Registration Number (A-Number)',
    body: (
      <div className="space-y-2">
        <div className="bg-gray-50 p-2 rounded border">
          <p className="font-bold text-gray-700 text-[10px] uppercase mb-1">Where to look if you have one:</p>
          <ul className="list-disc pl-4 space-y-1 text-xs">
            <li>
              <strong>F-1 OPT Students:</strong> Look at your previous EAD card (if you have one). It is labeled
              "USCIS #".
            </li>
            <li>
              <strong>H-1B/H-4:</strong> Look at your I-797 Approval Notice. It might be listed as "Beneficiary
              A-Number".
            </li>
            <li>
              <strong>Visa Stamp:</strong> Sometimes written in red ink on your U.S. Visa as "Registration Number".
            </li>
            <li>
              <strong>Green Card:</strong> Found on your Permanent Resident Card, labeled as "USCIS#" or "A-Number".
            </li>
          </ul>
        </div>
      </div>
    ),
  },
  i94: {
    title: 'Form I-94 Arrival-Departure Record',
    body: (
      <div className="space-y-2">
        <p>This is the 11-digit number given to you by Customs (CBP) when you last entered the U.S.</p>
        <div className="bg-blue-50 p-2 rounded border border-blue-100">
          <p className="font-bold text-blue-800 text-[10px] uppercase mb-1">How to find it:</p>
          <p className="text-xs">
            Most people do not have a paper card. You must go to the{' '}
            <a
              href="https://i94.cbp.dhs.gov"
              target="_blank"
              rel="noopener noreferrer"
              className="underline text-blue-600 hover:text-blue-800"
            >
              official CBP website
            </a>
            , click "Get Most Recent I-94", and enter your passport info.
          </p>
        </div>
      </div>
    ),
  },
  passport: {
    title: 'Passport Number',
    body: (
      <div>
        <p>
          Enter the number exactly as it appears on the <strong>biographical page</strong> (the page with your photo).
        </p>
        <p className="mt-2 text-gray-500 text-xs">
          Do <strong>not</strong> use the numbers found on the visa pages or the barcode at the bottom.
        </p>
      </div>
    ),
  },
  eligibility: {
    title: 'Eligibility Category Codes',
    body: (
      <div className="space-y-2">
        <p>
          This code tells USCIS <em>why</em> you are allowed to work.
        </p>
        <ul className="list-disc pl-4 space-y-1 text-gray-700 text-xs">
          <li>
            <strong>(c)(3)(B)</strong> - Standard F-1 Post-Completion OPT
          </li>
          <li>
            <strong>(c)(3)(C)</strong> - STEM OPT Extension
          </li>
          <li>
            <strong>(c)(26)</strong> - H-4 Spouse of H-1B holder
          </li>
          <li>
            <strong>(c)(8)</strong> - Asylum Applicant
          </li>
          <li>
            <strong>(a)(8)</strong> - Asylee (granted asylum)
          </li>
          <li>
            <strong>(c)(17)</strong> - TPS (Temporary Protected Status)
          </li>
        </ul>
        <p className="text-xs text-gray-500 mt-2">
          Enter each part separately: Category 1 = letter, Category 2 = number, Category 3 = letter/number (if
          applicable).
        </p>
      </div>
    ),
  },
  ssn: {
    title: 'Social Security Number (SSN)',
    body: (
      <div className="space-y-2">
        <p>Your 9-digit Social Security Number from your Social Security card.</p>
        <div className="bg-gray-50 p-2 rounded border">
          <p className="font-bold text-gray-700 text-[10px] uppercase mb-1">Format:</p>
          <p className="text-xs">Enter as XXX-XX-XXXX (with dashes).</p>
        </div>
        <p className="text-xs text-gray-500">
          <strong>Note:</strong> If you do not have an SSN yet, you can request one on this form (see "Social Security
          Card Application" section below).
        </p>
      </div>
    ),
  },
};

const HELP_CONTENT_ES: Record<TooltipType, HelpContent> = {
  aNumber: {
    title: 'Número de registro de extranjero (A-Number)',
    body: (
      <div className="space-y-2">
        <div className="bg-gray-50 p-2 rounded border">
          <p className="font-bold text-gray-700 text-[10px] uppercase mb-1">Dónde buscar si ya tienes uno:</p>
          <ul className="list-disc pl-4 space-y-1 text-xs">
            <li>
              <strong>Estudiantes F-1 con OPT:</strong> Mira tu tarjeta EAD anterior (si tienes). Está etiquetada como
              "USCIS #".
            </li>
            <li>
              <strong>H-1B / H-4:</strong> Mira tu Notificación de Aprobación I-797. A veces aparece como "Beneficiary
              A-Number".
            </li>
            <li>
              <strong>Visa en el pasaporte:</strong> A veces está escrito en tinta roja como "Registration Number".
            </li>
            <li>
              <strong>Green Card:</strong> En tu tarjeta de residente permanente, aparece como "USCIS#" o "A-Number".
            </li>
          </ul>
        </div>
      </div>
    ),
  },
  i94: {
    title: 'Formulario I-94 (registro de entrada y salida)',
    body: (
      <div className="space-y-2">
        <p>Es el número de 11 dígitos que te dio CBP (aduanas) la última vez que entraste a EE. UU.</p>
        <div className="bg-blue-50 p-2 rounded border border-blue-100">
          <p className="font-bold text-blue-800 text-[10px] uppercase mb-1">Cómo encontrarlo:</p>
          <p className="text-xs">
            La mayoría de las personas ya no reciben una tarjeta en papel. Tienes que ir al{' '}
            <a
              href="https://i94.cbp.dhs.gov"
              target="_blank"
              rel="noopener noreferrer"
              className="underline text-blue-600 hover:text-blue-800"
            >
              sitio oficial de CBP
            </a>
            , hacer clic en "Get Most Recent I-94" y escribir la información de tu pasaporte.
          </p>
        </div>
      </div>
    ),
  },
  passport: {
    title: 'Número de pasaporte',
    body: (
      <div>
        <p>
          Escribe el número exactamente como aparece en la <strong>página biográfica</strong> (la página con tu foto).
        </p>
        <p className="mt-2 text-gray-500 text-xs">
          No uses los números que aparecen en las páginas de visa ni el código de barras de la parte de abajo.
        </p>
      </div>
    ),
  },
  eligibility: {
    title: 'Códigos de categoría de elegibilidad',
    body: (
      <div className="space-y-2">
        <p>Este código le dice a USCIS por qué tienes derecho a trabajar.</p>
        <ul className="list-disc pl-4 space-y-1 text-gray-700 text-xs">
          <li>
            <strong>(c)(3)(B)</strong> - OPT estándar de estudiante F-1 después de graduarse
          </li>
          <li>
            <strong>(c)(3)(C)</strong> - Extensión STEM OPT
          </li>
          <li>
            <strong>(c)(26)</strong> - Cónyuge H-4 de titular de visa H-1B
          </li>
          <li>
            <strong>(c)(8)</strong> - Solicitante de asilo
          </li>
          <li>
            <strong>(a)(8)</strong> - Asilado (asilo ya aprobado)
          </li>
          <li>
            <strong>(c)(17)</strong> - Estatus de protección temporal (TPS)
          </li>
        </ul>
        <p className="text-xs text-gray-500 mt-2">
          Escribe cada parte por separado: Categoría 1 = letra, Categoría 2 = número, Categoría 3 = letra/número (si
          aplica).
        </p>
      </div>
    ),
  },
  ssn: {
    title: 'Número de Seguro Social (SSN)',
    body: (
      <div className="space-y-2">
        <p>Tu número de Seguro Social de 9 dígitos que aparece en tu tarjeta de Seguro Social.</p>
        <div className="bg-gray-50 p-2 rounded border">
          <p className="font-bold text-gray-700 text-[10px] uppercase mb-1">Formato:</p>
          <p className="text-xs">Escríbelo como XXX-XX-XXXX (con guiones).</p>
        </div>
        <p className="text-xs text-gray-500">
          <strong>Nota:</strong> Si todavía no tienes un SSN, puedes solicitarlo en este mismo formulario (ve la sección
          "Solicitud de tarjeta de Seguro Social" más abajo).
        </p>
      </div>
    ),
  },
};

export default function Tooltip({ type }: { type: TooltipType }) {
  const [isOpen, setIsOpen] = useState(false);
  const tooltipRef = useRef<HTMLDivElement>(null);
  const { lang } = useLanguage();

  const dict = lang === 'es' ? HELP_CONTENT_ES : HELP_CONTENT_EN;
  const content = dict[type];

  // Close tooltip when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (tooltipRef.current && !tooltipRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };

    if (isOpen) {
      document.addEventListener('mousedown', handleClickOutside);
    }

    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [isOpen]);

  return (
    <div className="relative inline-block ml-2" ref={tooltipRef}>
      <button
        type="button"
        onClick={(e) => {
          e.preventDefault();
          e.stopPropagation();
          setIsOpen(!isOpen);
        }}
        className="w-5 h-5 rounded-full bg-gray-200 text-gray-600 text-xs font-bold flex items-center justify-center hover:bg-blue-600 hover:text-white transition-colors cursor-help"
        aria-label="Help"
      >
        ?
      </button>

      {isOpen && (
        <div className="absolute z-50 bottom-full mb-2 left-1/2 -translate-x-1/2 w-80 bg-white p-4 rounded-lg shadow-xl border border-gray-300 text-xs text-left leading-relaxed">
          <div className="flex justify-between items-start mb-3 border-b pb-2">
            <h4 className="font-bold text-gray-900">{content.title}</h4>
            <button
              onClick={(e) => {
                e.preventDefault();
                e.stopPropagation();
                setIsOpen(false);
              }}
              className="text-gray-400 hover:text-gray-900 text-lg leading-none"
              aria-label="Close"
            >
              &times;
            </button>
          </div>
          <div className="text-gray-600">{content.body}</div>
          {/* Little arrow at the bottom */}
          <div className="absolute top-full left-1/2 -translate-x-1/2 -mt-1 border-8 border-transparent border-t-white"></div>
        </div>
      )}
    </div>
  );
}
