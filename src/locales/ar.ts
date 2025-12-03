import type { Dictionary } from './en';

export const ar: Dictionary = {
  app_title: 'SafeApply',
  start_application: 'ابدأ الطلب',

  home_hero_title_main: 'مبني من قبل المهاجرين،',
  home_hero_title_accent: 'من أجل المهاجرين',
  home_hero_tagline: 'اكتشف المساعدات بشكل آمن ومجاني',
  home_hero_body:
    'اعرف ما هي المساعدات المالية والرعاية الصحية التي قد تستحقها في ولاية واشنطن. بياناتك تبقى على جهازك ولا تُرسل إلى الخادم. لا تأثير على ملف الهجرة.',
  home_cta_find_title: '🔴 ابحث عن المساعدات',
  home_cta_find_desc: 'تحقّق إن كنت تستحق SNAP، Medicaid وغيرها',
  home_cta_forms_title: '🔵 تجهيز النماذج',
  home_cta_forms_desc: 'املأ نماذج USCIS بأمان (I-765، I-912، وغيرها)',
  home_trust_free: 'مجاني 100%',
  home_trust_no_data: 'لا نقوم بحفظ بياناتك',
  home_trust_safe: 'آمن للمهاجرين',
  home_trust_no_legal: 'ليست استشارة قانونية',

  // Forms dashboard
  forms_title: 'تجهيز النماذج',
  forms_subtitle:
    'املأ نماذج USCIS بطريقة آمنة. نحن نساعدك على كتابة إجاباتك في النماذج الرسمية.',
  forms_prose_title: 'تمثيل ذاتي (Pro Se) / ليست استشارة قانونية',
  forms_prose_body:
    'هذه الأدوات مخصّصة لملء النماذج وليست مكتب محاماة. هي فقط تكتب المعلومات كما تدخلها أنت في نماذج USCIS الرسمية. لا تعطي استشارة قانونية ولا تخبرك إن كان يجب عليك التقديم أم لا.',
  forms_status_available: 'متاح',
  forms_status_coming_soon: 'قريباً',
  forms_start_form_cta: 'ابدأ النموذج →',
  forms_how_title: 'كيف يعمل',
  forms_how_step1: 'تجيب عن الأسئلة بلغة بسيطة وواضحة (ليس بلغة قانونية).',
  forms_how_step2: 'نملأ النموذج الرسمي لـ USCIS بإجاباتك كما هي.',
  forms_how_step3: 'تقوم بتنزيل ملف PDF جاهز للتوقيع.',
  forms_how_step4: 'كل المعالجة تتم داخل متصفحك — بياناتك لا تغادر جهازك.',

  // Forms dashboard - per-form titles/descriptions
  forms_i765_title: 'I-765: تصريح العمل',
  forms_i765_desc:
    'طلب الحصول على تصريح عمل (Employment Authorization). يساعدك على العمل بشكل قانوني في الولايات المتحدة.',
  forms_i912_title: 'I-912: طلب إعفاء من الرسوم',
  forms_i912_desc:
    'قدّم طلباً لإعفاء رسوم USCIS إذا لم تكن قادراً على دفعها.',
  forms_ar11_title: 'AR-11: تغيير العنوان',
  forms_ar11_desc:
    'أخبر USCIS عند تغيير عنوانك. يجب تحديث العنوان خلال 10 أيام من الانتقال.',
  forms_g639_title: 'G-639: طلب معلومات (FOIA)',
  forms_g639_desc:
    'اطلب نسخاً من سجلات الهجرة الخاصة بك والمحفوظة لدى USCIS.',

  // I-765 form page (keep concise Arabic, PDFs remain English)
  i765_title: 'مساعد تصريح العمل (I-765)',
  i765_intro:
    'هذه الأداة مخصّصة لملء النموذج وليست محامياً. تساعدك على كتابة معلوماتك في النموذج الرسمي I-765 الخاص بـ USCIS. لا تقدّم استشارة قانونية.',
  i765_prose_title: 'تمثيل ذاتي / ليست استشارة قانونية',
  i765_prose_intro: 'باستخدام هذه الأداة، فأنت تفهم أن:',
  i765_prose_bullet1: 'أنت تمثّل نفسك بنفسك (pro se).',
  i765_prose_bullet2: 'هذه الأداة تملأ النموذج بنفس النص الذي تكتبه أنت.',
  i765_prose_bullet3: 'هي لا تخبرك إن كان يجب عليك التقديم على أي فائدة هجرة أم لا.',
  i765_part1_title: 'الجزء 1. سبب التقديم',
  i765_part1_helper: 'أنا أقدّم طلباً لـ (اختر خياراً واحداً فقط):',
  i765_part1_opt_initial: 'تصريح أولي لقبول العمل',
  i765_part1_opt_replacement:
    'استبدال بطاقة تصريح عمل مفقودة أو مسروقة أو متضررة',
  i765_part1_opt_renewal: 'تجديد تصريح العمل الخاص بي',

  // I-765 Part 2 – Names & other names
  i765_part2_title: 'الجزء 2. اسمك القانوني الكامل',
  i765_label_first_name: 'الاسم الأول (First)',
  i765_label_last_name: 'اسم العائلة (Last)',
  i765_label_middle_name: 'الاسم الأوسط (Middle)',
  i765_label_has_other_names: 'استخدمت أسماء أخرى في السابق',
  i765_label_other_name1: 'الاسم 1',
  i765_label_other_name2: 'الاسم 2 (اختياري)',
  i765_placeholder_first: 'الاسم الأول',
  i765_placeholder_middle: 'الاسم الأوسط',
  i765_placeholder_last: 'اسم العائلة',

  // For brevity, other keys fall back to English for now
  // (field labels, preview text, screener copy, etc.)
  label_reason: 'Reason for Applying',
  helper_reason: 'This tells USCIS which queue to put your application in.',
  opt_initial_title: 'Initial permission',
  opt_initial_desc: 'I have never applied for work authorization before.',
  opt_replacement_title: 'Replacement of lost card',
  opt_replacement_desc: 'My previous card was lost, stolen, or damaged.',
  error_required: 'This field is required',
  error_zip: 'Zip code must be 5 digits',
  legal_disclaimer: 'We are not attorneys. This is a self-help tool.',
};


