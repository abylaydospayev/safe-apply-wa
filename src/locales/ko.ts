import type { Dictionary } from './en';

export const ko: Dictionary = {
  app_title: 'SafeApply',
  start_application: '신청 시작하기',

  home_hero_title_main: '이민자가 만든,',
  home_hero_title_accent: '이민자를 위한 서비스',
  home_hero_tagline: '안전하고 무료로 혜택을 확인하세요',
  home_hero_body:
    '워싱턴주에서 받을 수 있는 현금·의료 혜택을 확인해 보세요. 데이터는 내 기기 안에만 저장되고, 서버로 전송되지 않습니다. 이민 신청에도 영향을 주지 않습니다.',
  home_cta_find_title: '🔴 혜택 찾기',
  home_cta_find_desc: 'SNAP, Medicaid 등 자격 여부를 확인하세요',
  home_cta_forms_title: '🔵 신청서 준비',
  home_cta_forms_desc: 'USCIS 신청서(I-765, I-912 등)를 안전하게 작성하세요',
  home_trust_free: '100% 무료',
  home_trust_no_data: '데이터 저장 없음',
  home_trust_safe: '이민자에게 안전',
  home_trust_no_legal: '법률 자문 아님',

  // Forms dashboard
  forms_title: '신청서 준비',
  forms_subtitle:
    'USCIS 신청서를 안전하게 작성할 수 있도록 도와드립니다. 사용자의 답변을 그대로 공식 양식에 옮겨 적습니다.',
  forms_prose_title: '본인 스스로 진행 (Pro Se) / 법률 자문 아님',
  forms_prose_body:
    '이 도구는 신청서를 깔끔하게 작성하기 위한 도구일 뿐, 변호사가 아닙니다. 당신이 입력한 내용을 USCIS 공식 양식에 그대로 입력해 줄 뿐이며, 법률 자문이나 “신청해야 한다/하지 말아야 한다”와 같은 판단을 제공하지 않습니다.',
  forms_status_available: '이용 가능',
  forms_status_coming_soon: '준비 중',
  forms_start_form_cta: '신청서 시작하기 →',
  forms_how_title: '이용 방법',
  forms_how_step1: '어려운 법률 용어가 아닌, 일상적인 언어로 질문에 답합니다.',
  forms_how_step2: '당신이 쓴 내용을 그대로 USCIS 공식 양식에 옮겨 적습니다.',
  forms_how_step3: '인쇄 및 서명이 가능한 PDF 파일을 내려받습니다.',
  forms_how_step4: '모든 처리는 브라우저 안에서만 이루어지며, 데이터는 기기를 벗어나지 않습니다.',

  // Forms dashboard - per-form titles/descriptions
  forms_i765_title: 'I-765: 취업 허가 신청서',
  forms_i765_desc:
    '취업 허가(Employment Authorization)를 받기 위한 신청서입니다. 미국에서 합법적으로 일할 수 있는 권한을 받는 데 사용됩니다.',
  forms_i912_title: 'I-912: 수수료 면제 신청',
  forms_i912_desc:
    'USCIS 접수 수수료를 감당하기 어렵다면, 이 양식으로 수수료 면제를 요청할 수 있습니다.',
  forms_ar11_title: 'AR-11: 주소 변경 신고',
  forms_ar11_desc:
    '이사했을 때 USCIS에 새 주소를 알리는 양식입니다. 이사 후 10일 이내 신고가 필요합니다.',
  forms_g639_title: 'G-639: FOIA 기록 요청',
  forms_g639_desc:
    'USCIS가 보관하고 있는 본인의 이민 기록 사본을 요청하는 양식입니다.',

  // I-765 form page (short Korean copy; PDF stays English)
  i765_title: '취업 허가 도우미 (I-765)',
  i765_intro:
    '이 도구는 신청서를 대신 입력해 주는 도우미일 뿐, 변호사가 아닙니다. USCIS 공식 I-765 양식에 당신이 적은 내용을 그대로 옮겨 적어 줍니다. 법률 자문은 제공하지 않습니다.',
  i765_prose_title: '본인 스스로 진행 / 법률 자문 아님',
  i765_prose_intro: '이 도구를 사용함으로써, 당신은 다음을 이해합니다:',
  i765_prose_bullet1: '당신은 변호사 없이 스스로(본인) 신청을 진행합니다 (pro se).',
  i765_prose_bullet2: '이 도우미는 당신이 입력한 글자를 그대로 양식에 적을 뿐입니다.',
  i765_prose_bullet3:
    '어떤 이민 혜택을 신청해야 하는지, 또는 신청하지 말아야 하는지에 대한 판단은 제공하지 않습니다.',
  i765_part1_title: '1부. 신청 사유',
  i765_part1_helper: '다음 중 한 가지 이유로 신청합니다 (한 가지만 선택):',
  i765_part1_opt_initial: '최초로 취업 허가를 신청합니다.',
  i765_part1_opt_replacement: '분실·도난·훼손된 취업 허가 카드의 재발급을 신청합니다.',
  i765_part1_opt_renewal: '기존 취업 허가의 연장을 신청합니다.',

  // I-765 Part 2 – Names & other names
  i765_part2_title: '2부. 법적 이름 전체',
  i765_label_first_name: '이름 (First)',
  i765_label_last_name: '성 (Last)',
  i765_label_middle_name: '가운데 이름 (Middle)',
  i765_label_has_other_names: '과거에 사용했던 다른 이름이 있습니다.',
  i765_label_other_name1: '이름 1',
  i765_label_other_name2: '이름 2 (선택 사항)',
  i765_placeholder_first: '이름',
  i765_placeholder_middle: '가운데 이름',
  i765_placeholder_last: '성',

  // For brevity, other keys fall back to English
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


