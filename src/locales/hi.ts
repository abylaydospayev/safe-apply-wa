import type { Dictionary } from './en';

export const hi: Dictionary = {
  // Navigation
  app_title: 'SafeApply',
  start_application: 'आवेदन शुरू करें',

  home_hero_title_main: 'प्रवासियों द्वारा बनाया गया,',
  home_hero_title_accent: 'प्रवासियों के लिए',
  home_hero_tagline: 'सुरक्षित और निःशुल्क लाभ जाँच',
  home_hero_body:
    'जानें कि वॉशिंगटन राज्य में आप कौन‑कौन सी मुफ़्त सहायता और स्वास्थ्य सेवाओं के लिए पात्र हो सकते हैं। आपका डेटा आपके डिवाइस से बाहर नहीं जाता। कोई आव्रजन (इमिग्रेशन) परिणाम नहीं।',
  home_cta_find_title: '🔴 लाभ खोजें',
  home_cta_find_desc: 'जाँचें कि क्या आप SNAP, Medicaid और अन्य के लिए पात्र हैं',
  home_cta_forms_title: '🔵 फ़ॉर्म तैयार करें',
  home_cta_forms_desc: 'USCIS फ़ॉर्म (I-765, I-912 आदि) सुरक्षित रूप से भरें',
  home_trust_free: '100% निःशुल्क',
  home_trust_no_data: 'कोई डेटा सहेजा नहीं जाता',
  home_trust_safe: 'प्रवासियों के लिए सुरक्षित',
  home_trust_no_legal: 'कोई कानूनी सलाह नहीं',

  // Forms dashboard
  forms_title: 'फॉर्म तैयार करें',
  forms_subtitle:
    'USCIS फ़ॉर्म को सुरक्षित रूप से भरें। हम आपकी दी हुई जानकारी को सरकारी आधिकारिक फ़ॉर्म में टाइप करने में मदद करते हैं।',
  forms_prose_title: 'प्रो से (Pro Se) / कोई कानूनी सलाह नहीं',
  forms_prose_body:
    'ये उपकरण फ़ॉर्म भरने के लिए हैं, वकील नहीं। ये केवल आपकी दी हुई जानकारी को USCIS के आधिकारिक फ़ॉर्म में ठीक उसी तरह लिखते हैं। ये कानूनी सलाह नहीं देते और न ही बताते हैं कि आपको आवेदन करना चाहिए या नहीं।',
  forms_status_available: 'उपलब्ध',
  forms_status_coming_soon: 'जल्द आ रहा है',
  forms_start_form_cta: 'फ़ॉर्म शुरू करें →',
  forms_how_title: 'कैसे काम करता है',
  forms_how_step1: 'आप सामान्य, आसान भाषा में प्रश्नों के जवाब देते हैं (सरकारी भाषा नहीं)।',
  forms_how_step2: 'हम आपके सही शब्दों के साथ USCIS का आधिकारिक फ़ॉर्म भरते हैं।',
  forms_how_step3: 'आप एक PDF डाउनलोड करते हैं जो तुरंत हस्ताक्षर करने के लिए तैयार है।',
  forms_how_step4:
    'सारा प्रोसेसिंग आपके ब्राउज़र के अंदर होता है — आपका डेटा आपके डिवाइस से बाहर नहीं जाता।',

  // Forms dashboard - per-form titles/descriptions
  forms_i765_title: 'I-765: वर्क परमिट',
  forms_i765_desc: 'रोज़गार प्राधिकरण (Employment Authorization) के लिए आवेदन। इससे आपको अमेरिका में कानूनी रूप से काम करने की अनुमति मिलती है।',
  forms_i912_title: 'I-912: शुल्क माफी (Fee Waiver)',
  forms_i912_desc: 'यदि आप USCIS की फ़ाइलिंग फीस नहीं चुका सकते, तो इस फ़ॉर्म से शुल्क माफी का अनुरोध करें।',
  forms_ar11_title: 'AR-11: पता बदलने का फ़ॉर्म',
  forms_ar11_desc: 'जब आप शिफ्ट होते हैं, तो USCIS को सूचित करें। स्थान बदलने के 10 दिनों के भीतर यह ज़रूरी है।',
  forms_g639_title: 'G-639: FOIA अनुरोध',
  forms_g639_desc: 'USCIS से अपने इमिग्रेशन रिकॉर्ड (फ़ाइल की कॉपी) मँगवाने के लिए यह फ़ॉर्म उपयोग करें।',

  // I-765 form page
  i765_title: 'वर्क परमिट असिस्टेंट (I-765)',
  i765_intro:
    'यह उपकरण एक फ़ॉर्म‑फिलर है, वकील नहीं। यह आपको USCIS के आधिकारिक I-765 फ़ॉर्म में जानकारी टाइप करने में मदद करता है। यह कोई कानूनी सलाह नहीं देता।',
  i765_prose_title: 'प्रो से (Pro Se) / कोई कानूनी सलाह नहीं',
  i765_prose_intro: 'इस उपकरण का उपयोग करके आप समझते हैं कि:',
  i765_prose_bullet1: 'आप स्वयं अपना प्रतिनिधित्व कर रहे हैं (pro se)।',
  i765_prose_bullet2: 'यह उपकरण केवल वही टेक्स्ट फ़ॉर्म में डालता है जो आप टाइप करते हैं।',
  i765_prose_bullet3:
    'यह यह नहीं बताता कि आपको किसी भी इमिग्रेशन लाभ के लिए आवेदन करना चाहिए या नहीं।',
  i765_part1_title: 'भाग 1. आवेदन करने का कारण',
  i765_part1_helper: 'मैं निम्न में से (केवल एक) के लिए आवेदन कर रहा/रही हूँ:',
  i765_part1_opt_initial: 'रोज़गार स्वीकार करने की प्रारंभिक अनुमति',
  i765_part1_opt_replacement:
    'खोए, चोरी हुए या क्षतिग्रस्त रोजगार प्राधिकरण दस्तावेज़ का प्रतिस्थापन',
  i765_part1_opt_renewal: 'मेरे रोजगार प्राधिकरण का नवीनीकरण',

  // I-765 Part 2 – Names & other names
  i765_part2_title: 'भाग 2. आपका पूरा कानूनी नाम',
  i765_label_first_name: 'प्रथम नाम (First)',
  i765_label_last_name: 'उपनाम / परिवार का नाम (Last)',
  i765_label_middle_name: 'मध्य नाम (Middle)',
  i765_label_has_other_names: 'मैंने पहले अन्य नामों का उपयोग किया है',
  i765_label_other_name1: 'नाम 1',
  i765_label_other_name2: 'नाम 2 (वैकल्पिक)',
  i765_placeholder_first: 'प्रथम नाम',
  i765_placeholder_middle: 'मध्य नाम',
  i765_placeholder_last: 'उपनाम',

  // I-765 mailing, demographics, contact & preview (titles/buttons)
  i765_section_mailing_title: 'डाक का पता (Mailing Address)',
  i765_section_physical_same_label: 'मेरा भौतिक पता (Physical Address) मेरे डाक पते जैसा ही है',
  i765_section_other_info_title: 'अन्य जानकारी',
  i765_section_citizenship_title: 'नागरिकता या राष्ट्रीयता वाला देश / देश',
  i765_section_birth_title: 'जन्म स्थान',
  i765_section_arrival_title: 'संयुक्त राज्य में आपकी पिछली प्रवेश की जानकारी',
  i765_section_eligibility_title: 'पात्रता श्रेणी (Eligibility Category)',
  i765_section_eligibility_helper:
    'अपनी पात्रता श्रेणी की सही अक्षर और संख्या लिखें (उदाहरण के लिए, (a)(8), (c)(17)(iii)).',
  i765_section_contact_title: 'संपर्क जानकारी',
  i765_abc_checkbox:
    'मैं एक साल्वाडोरन या ग्वाटेमाला नागरिक हूँ जो ABC सेटलमेंट एग्रीमेंट के तहत लाभ के लिए पात्र है।',
  i765_permission_checkbox:
    'मैं समझता/समझती हूँ कि यह उपकरण फ़ॉर्म को ठीक उसी तरह भरता है जैसा मैं लिखता/लिखती हूँ और यह कानूनी सलाह नहीं देता।',
  i765_preview_toggle_show: 'पूर्वावलोकन दिखाएँ (Show Preview)',
  i765_preview_toggle_hide: 'पूर्वावलोकन छुपाएँ (Hide Preview)',
  i765_preview_inspect_button: '🔍 PDF फ़ील्ड जाँचें',
  i765_preview_inspecting: 'जाँचा जा रहा है...',
  i765_preview_data_title: 'वे डेटा जो PDF में भरे जाएँगे:',
  i765_preview_pdf_fields_title: 'वे PDF फ़ील्ड नाम जो भरे जाएँगे:',
  i765_download_button: 'I-765 PDF देखें और डाउनलोड करें',
  i765_preview_modal_title: 'अपना I-765 फ़ॉर्म पूर्वावलोकन करें',
  i765_preview_modal_back: 'वापस जाकर संपादित करें',
  i765_preview_modal_download: 'PDF डाउनलोड करें',
  i765_preview_modal_warning:
    '⚠️ महत्वपूर्ण: अपने फ़ॉर्म को ध्यान से जाँचें। डाउनलोड करने से पहले सुनिश्चित करें कि सारी जानकारी सही है। अगर कोई गलती मिले तो आप वापस जाकर सुधार सकते हैं।',

  // Form Part 1
  label_reason: 'आवेदन करने का कारण',
  helper_reason: 'यह USCIS को बताता है कि आपके आवेदन को किस श्रेणी (queue) में रखा जाए।',

  // Options
  opt_initial_title: 'प्रारंभिक अनुमति (Initial Permission)',
  opt_initial_desc: 'मैंने पहले कभी कार्य प्राधिकरण (Work Authorization) के लिए आवेदन नहीं किया है।',

  opt_replacement_title: 'खोए हुए कार्ड का प्रतिस्थापन',
  opt_replacement_desc:
    'मेरा पिछला कार्ड खो गया था, चोरी हो गया था, या क्षतिग्रस्त हो गया था।',

  // Validation
  error_required: 'यह जानकारी अनिवार्य है',
  error_zip: 'ज़िप कोड 5 अंकों का होना चाहिए',

  // Legal Warning
  legal_disclaimer: 'हम वकील नहीं हैं। यह एक स्वयं सहायता (self-help) उपकरण है।',
};


