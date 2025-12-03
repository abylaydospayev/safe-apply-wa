import type { Dictionary } from './en';

export const ru: Dictionary = {
  app_title: 'SafeApply',
  start_application: 'Начать заявку',

  home_hero_title_main: 'Создано иммигрантами,',
  home_hero_title_accent: 'для иммигрантов',
  home_hero_tagline: 'Безопасная и бесплатная проверка льгот',
  home_hero_body:
    'Узнайте, на какие денежные выплаты и медицинские программы вы можете иметь право в штате Вашингтон. Ваши данные остаются только на вашем устройстве и не отправляются на сервер. Это не влияет на ваш иммиграционный процесс.',
  home_cta_find_title: '🔴 Проверить льготы',
  home_cta_find_desc: 'Проверьте, имеете ли вы право на SNAP, Medicaid и другие программы',
  home_cta_forms_title: '🔵 Подготовить формы',
  home_cta_forms_desc: 'Безопасное заполнение форм USCIS (I-765, I-912 и др.)',
  home_trust_free: '100% бесплатно',
  home_trust_no_data: 'Мы не сохраняем ваши данные',
  home_trust_safe: 'Безопасно для иммигрантов',
  home_trust_no_legal: 'Это не юридическая консультация',

  // Forms dashboard
  forms_title: 'Подготовка форм',
  forms_subtitle:
    'Помогаем безопасно заполнить формы USCIS. Мы переносим ваши ответы в официальные государственные бланки.',
  forms_prose_title: 'Самостоятельное заполнение (Pro Se) / не юридическая помощь',
  forms_prose_body:
    'Эти инструменты помогают аккуратно заполнить формы и не являются адвокатами. Они лишь переносят введённую вами информацию в официальные формы USCIS. Они не дают юридических советов и не говорят, стоит ли вам подавать заявление.',
  forms_status_available: 'Доступно',
  forms_status_coming_soon: 'Скоро',
  forms_start_form_cta: 'Начать форму →',
  forms_how_title: 'Как это работает',
  forms_how_step1: 'Вы отвечаете на вопросы простым, понятным языком (без юридического жаргона).',
  forms_how_step2: 'Мы заполняем официальную форму USCIS именно вашими ответами.',
  forms_how_step3: 'Вы скачиваете PDF, готовый к подписи.',
  forms_how_step4:
    'Вся обработка происходит в вашем браузере — ваши данные не покидают ваше устройство.',

  // Forms dashboard - per-form titles/descriptions
  forms_i765_title: 'I-765: Разрешение на работу',
  forms_i765_desc:
    'Заявление на получение разрешения на работу (Employment Authorization). Позволяет легально работать в США.',
  forms_i912_title: 'I-912: Освобождение от сборов',
  forms_i912_desc:
    'Ходатайство об освобождении от уплаты сборов USCIS, если вы не можете их оплатить.',
  forms_ar11_title: 'AR-11: Уведомление об изменении адреса',
  forms_ar11_desc:
    'Уведомление USCIS о смене адреса. Сделать это необходимо в течение 10 дней после переезда.',
  forms_g639_title: 'G-639: Запрос информации (FOIA)',
  forms_g639_desc:
    'Запрос копий ваших иммиграционных материалов, хранящихся в USCIS.',

  // I-765 form page (short Russian copy, PDFs remain English)
  i765_title: 'Помощник по форме I-765 (разрешение на работу)',
  i765_intro:
    'Этот инструмент помогает заполнять форму и не является адвокатом. Он просто переносит введённую вами информацию в официальную форму I-765 USCIS. Юридические советы не предоставляются.',
  i765_prose_title: 'Самостоятельное заполнение / не юридическая помощь',
  i765_prose_intro: 'Используя этот инструмент, вы понимаете, что:',
  i765_prose_bullet1: 'Вы представляете себя сами (pro se), без адвоката.',
  i765_prose_bullet2: 'Инструмент лишь вписывает в форму именно тот текст, который вы вводите.',
  i765_prose_bullet3:
    'Он не говорит вам, следует ли вам подавать заявление на какую-либо иммиграционную льготу.',
  i765_part1_title: 'Часть 1. Причина подачи заявления',
  i765_part1_helper: 'Я подаю заявление по следующей причине (выберите только один вариант):',
  i765_part1_opt_initial: 'Первичное получение разрешения на работу',
  i765_part1_opt_replacement:
    'Замена утерянной, украденной или повреждённой карты разрешения на работу',
  i765_part1_opt_renewal: 'Продление моего разрешения на работу',

  // I-765 Part 2 – Names & other names
  i765_part2_title: 'Часть 2. Ваше полное юридическое имя',
  i765_label_first_name: 'Имя (First)',
  i765_label_last_name: 'Фамилия (Last)',
  i765_label_middle_name: 'Отчество / второе имя (Middle)',
  i765_label_has_other_names: 'Ранее я использовал(а) другие имена',
  i765_label_other_name1: 'Имя 1',
  i765_label_other_name2: 'Имя 2 (дополнительно)',
  i765_placeholder_first: 'Имя',
  i765_placeholder_middle: 'Отчество / второе имя',
  i765_placeholder_last: 'Фамилия',

  // For brevity, all remaining keys fall back to English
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


