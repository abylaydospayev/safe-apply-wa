import React from 'react';
import { useLanguage } from '@/hooks/useLanguage';

interface GuideModalProps {
  programId: string;
  onClose: () => void;
}

export default function GuideModal({ programId, onClose }: GuideModalProps) {
  const { lang } = useLanguage();
  const language = lang === 'es' ? 'es' : 'en';

  // CONTENT STRATEGY: 
  // We map the specific program ID to a set of "Cheat Sheet" instructions.
  
  const contentByLang = {
    en: {
      basic_food: {
        title: "How to apply for Basic Food (SNAP)",
        url: "https://www.washingtonconnection.org/home/",
        steps: [
          "Click the link below to open WashingtonConnection.org",
          "Look for the button that says 'Apply Now' (green button).",
          "Create an account? You can choose 'Apply as Guest' if you don't want to make an account yet.",
          "⚠️ TRICKY QUESTION: When it asks about 'Resources' (savings), be honest. Most immigrants can have up to $3,000 in the bank and still qualify.",
          "Documents: Take a photo of your Green Card (front and back) and your last paystub."
        ]
      },
      apple_health: {
        title: "How to apply for Apple Health",
        url: "https://www.wahealthplanfinder.org/",
        steps: [
          "Click the link below to open WAHealthPlanFinder.org",
          "Click 'Sign In' -> 'Create an Account'.",
          "⚠️ IMPORTANT: If you are undocumented, do NOT mark 'US Citizen'. Mark 'No SSN' if you don't have one.",
          "Income: Enter your income BEFORE taxes (Gross Income).",
          "If the system says 'Verification Pending', do not panic. It just means a human needs to look at your documents."
        ]
      },
      // Fallback for other programs
      default: {
        title: "Application Guide",
        url: "https://www.washingtonconnection.org/home/",
        steps: [
          "Have your ID and proof of address ready.",
          "Be honest about your income.",
          "If you get stuck, call 877-501-2233."
        ]
      }
    },
    es: {
      basic_food: {
        title: "Cómo solicitar Basic Food (SNAP)",
        url: "https://www.washingtonconnection.org/home/",
        steps: [
          "Haz clic en el enlace de abajo para abrir WashingtonConnection.org.",
          "Busca el botón que dice 'Apply Now' (botón verde).",
          "¿Crear una cuenta? Puedes elegir 'Apply as Guest' si no quieres crear una cuenta todavía.",
          "⚠️ PREGUNTA DIFÍCIL: Cuando te pregunte sobre 'Resources' (ahorros), sé honesto. La mayoría de los inmigrantes pueden tener hasta $3,000 en el banco y seguir calificando.",
          "Documentos: Toma una foto de tu Green Card (frente y reverso) y de tu último talón de pago."
        ]
      },
      apple_health: {
        title: "Cómo solicitar Apple Health",
        url: "https://www.wahealthplanfinder.org/",
        steps: [
          "Haz clic en el enlace de abajo para abrir WAHealthPlanFinder.org.",
          "Haz clic en 'Sign In' → 'Create an Account'.",
          "⚠️ IMPORTANTE: Si eres indocumentado, NO marques 'US Citizen'. Marca 'No SSN' si no tienes número de seguro social.",
          "Ingresos: Escribe tu ingreso ANTES de impuestos (ingreso bruto).",
          "Si el sistema dice 'Verification Pending', no te asustes. Solo significa que una persona tiene que revisar tus documentos."
        ]
      },
      default: {
        title: "Guía de solicitud",
        url: "https://www.washingtonconnection.org/home/",
        steps: [
          "Ten tu identificación y comprobante de domicilio listos.",
          "Sé honesto sobre tus ingresos.",
          "Si te atoras, llama al 877-501-2233."
        ]
      }
    }
  };

  const safetyMythsByLang: Record<'en' | 'es', { myth: string; fact: string }[]> = {
    en: [
      {
        myth: "If I use SNAP, my child cannot get financial aid for college.",
        fact: "FALSE. SNAP does NOT hurt financial aid (FAFSA). In fact, it often helps them qualify for more aid."
      },
      {
        myth: "They will force my child to join the military to pay it back.",
        fact: "FALSE. This is a common rumor, but it is 100% untrue. Benefits are not a loan."
      },
      {
        myth: "Sharing my info will alert Immigration (ICE).",
        fact: "FALSE. WA State law prevents health agencies from sharing your info for immigration enforcement."
      }
    ],
    es: [
      {
        myth: "Si uso SNAP, mi hijo no podrá recibir ayuda financiera para la universidad.",
        fact: "FALSO. SNAP NO daña la ayuda financiera (FAFSA). De hecho, muchas veces les ayuda a calificar para más ayuda."
      },
      {
        myth: "Van a obligar a mi hijo a entrar al ejército para pagar la ayuda.",
        fact: "FALSO. Es un rumor muy común, pero es 100% mentira. Los beneficios no son un préstamo."
      },
      {
        myth: "Compartir mi información va a avisar a Inmigración (ICE).",
        fact: "FALSO. La ley del estado de Washington no permite que las agencias de salud compartan tu información para hacer cumplir leyes de inmigración."
      }
    ]
  };

  const headerTitle = language === 'es' ? '📝 Guía rápida' : '📝 Cheat Sheet';
  const safetyHeader =
    language === 'es' ? '🛡️ Revisión de seguridad: rumores comunes' : '🛡️ Safety Check: Common Rumors';
  const readyText =
    language === 'es'
      ? '¿Lista o listo? Mantén esta ventana abierta mientras llenas la solicitud.'
      : 'Ready? Keep this window open while you apply.';
  const goText =
    language === 'es' ? 'Ir al sitio del gobierno ↗' : 'Go to Government Website ↗';
  const closeText = language === 'es' ? 'Cerrar' : 'Close';

  const content = contentByLang[language];
  const safetyMyths = safetyMythsByLang[language];

  // Select the right content based on the ID, or use default
  const guide = content[programId as keyof typeof content] || content.default;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
      <div className="bg-white rounded-xl shadow-2xl max-w-lg w-full max-h-[90vh] overflow-y-auto">
        
        {/* HEADER */}
        <div className="bg-blue-900 p-4 rounded-t-xl flex justify-between items-center">
          <h3 className="text-white font-bold text-lg">{headerTitle}</h3>
          <button onClick={onClose} className="text-blue-200 hover:text-white font-bold text-xl">&times;</button>
        </div>

        {/* BODY */}
        <div className="p-6 space-y-4">
          <h2 className="text-2xl font-bold text-gray-800">{guide.title}</h2>
          
          <div className="space-y-4">
            {guide.steps.map((step, index) => (
              <div key={index} className="flex gap-3">
                <div className="flex-shrink-0 w-6 h-6 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center font-bold text-sm">
                  {index + 1}
                </div>
                <p className="text-gray-700 text-sm leading-relaxed">{step}</p>
              </div>
            ))}
          </div>

          <div className="bg-blue-50 p-4 rounded-lg mt-4">
            <h4 className="font-bold text-blue-900 flex items-center gap-2">
              {safetyHeader}
            </h4>
            <div className="space-y-3 mt-2">
              {safetyMyths.map((item, i) => (
                <div key={i} className="text-sm">
                  <p className="text-red-800 font-semibold">Myth: "{item.myth}"</p>
                  <p className="text-green-800 font-bold">✓ Fact: {item.fact}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="mt-6 pt-6 border-t border-gray-100">
            <p className="text-xs text-gray-500 mb-2 text-center">
              {readyText}
            </p>
            <a 
              href={guide.url} 
              target="_blank" 
              rel="noreferrer"
              className="block w-full bg-green-600 hover:bg-green-700 text-white font-bold text-center py-3 rounded-lg shadow transition-transform active:scale-95"
            >
              {goText}
            </a>
            <button 
              onClick={onClose}
              className="block w-full text-center text-gray-400 text-sm mt-3 hover:text-gray-600"
            >
              {closeText}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}