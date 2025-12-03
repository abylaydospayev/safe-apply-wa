import type { Dictionary } from './en';

export const zh: Dictionary = {
  app_title: 'SafeApply',
  start_application: '开始申请',

  home_hero_title_main: '由移民创建，',
  home_hero_title_accent: '服务移民',
  home_hero_tagline: '安全、免费的福利筛查',
  home_hero_body:
    '了解您在华盛顿州可能符合哪些现金援助和医疗福利。您的资料只保留在您的设备上，不会上传服务器，不影响移民申请。',
  home_cta_find_title: '🔴 查找福利',
  home_cta_find_desc: '查看您是否符合 SNAP、Medicaid 等项目',
  home_cta_forms_title: '🔵 准备移民表格',
  home_cta_forms_desc: '安全填写 USCIS 表格（I-765、I-912 等）',
  home_trust_free: '100% 免费',
  home_trust_no_data: '不保存个人资料',
  home_trust_safe: '对移民安全',
  home_trust_no_legal: '不提供法律建议',

  // Forms dashboard
  forms_title: '准备移民表格',
  forms_subtitle:
    '安全填写 USCIS 表格。我们帮你把答案准确地输入到官方政府表格中。',
  forms_prose_title: '自行办理（Pro Se） / 非法律服务',
  forms_prose_body:
    '这些工具是表格填写助手，不是律师。它们只会根据你输入的内容，把信息写入 USCIS 官方表格，不提供法律意见，也不会告诉你是否应该递交申请。',
  forms_status_available: '可用',
  forms_status_coming_soon: '即将推出',
  forms_start_form_cta: '开始填写表格 →',
  forms_how_title: '使用方式',
  forms_how_step1: '你用简单的日常语言回答问题（不是政府术语）。',
  forms_how_step2: '我们把你的原话填写到 USCIS 官方表格上。',
  forms_how_step3: '你下载一份可打印、可签名的 PDF。',
  forms_how_step4: '所有处理都在你的浏览器中完成——你的资料不会离开你的设备。',

  // Forms dashboard - per-form titles/descriptions
  forms_i765_title: 'I-765：工作许可申请',
  forms_i765_desc: '就业授权申请表。帮助你获得在美国合法工作的许可。',
  forms_i912_title: 'I-912：费用减免申请',
  forms_i912_desc: '如果无法负担 USCIS 费用，可使用此表申请减免费用。',
  forms_ar11_title: 'AR-11：地址变更',
  forms_ar11_desc: '搬家后通知 USCIS。你必须在搬家后 10 天内更新地址。',
  forms_g639_title: 'G-639：FOIA 信息申请',
  forms_g639_desc: '向 USCIS 申请获取你移民案件的档案复印件。',

  // I-765 form page
  i765_title: '工作许可助手（I-765）',
  i765_intro:
    '本工具是表格填写助手，不是律师。它帮助你在 USCIS 官方 I-765 表格中输入信息，不提供任何法律建议。',
  i765_prose_title: '自行办理（Pro Se） / 非法律服务',
  i765_prose_intro: '使用本工具即表示你理解：',
  i765_prose_bullet1: '你是自己代表自己办理（pro se）。',
  i765_prose_bullet2: '本工具只会把你输入的文字原样写到表格上。',
  i765_prose_bullet3: '它不会告诉你是否应该申请任何移民福利。',
  i765_part1_title: '第一部分：申请原因',
  i765_part1_helper: '我申请的是（只能选择一项）：',
  i765_part1_opt_initial: '首次申请工作许可',
  i765_part1_opt_replacement: '补办遗失、被盗或损坏的工作许可卡',
  i765_part1_opt_renewal: '续期我的工作许可',

  // I-765 Part 2 – Names & other names
  i765_part2_title: '第二部分：您的法定姓名',
  i765_label_first_name: '名字（First）',
  i765_label_last_name: '姓氏（Last）',
  i765_label_middle_name: '中间名',
  i765_label_has_other_names: '我曾经使用过其他姓名',
  i765_label_other_name1: '姓名 1',
  i765_label_other_name2: '姓名 2（可选）',
  i765_placeholder_first: '名',
  i765_placeholder_middle: '中间名',
  i765_placeholder_last: '姓',

  // I-765 mailing, demographics, contact & preview (titles/buttons)
  i765_section_mailing_title: '邮寄地址',
  i765_section_physical_same_label: '我的居住地址与邮寄地址相同',
  i765_section_other_info_title: '其他信息',
  i765_section_citizenship_title: '国籍或公民身份所属国家（地区）',
  i765_section_birth_title: '出生地点',
  i765_section_arrival_title: '最近一次入境美国的信息',
  i765_section_eligibility_title: '资格类别',
  i765_section_eligibility_helper:
    '填写与你的资格相对应的字母和数字（例如 (a)(8)、(c)(17)(iii)）。',
  i765_section_contact_title: '联系信息',
  i765_abc_checkbox: '我是有资格根据 ABC 和解协议获得福利的萨尔瓦多人或危地马拉人。',
  i765_permission_checkbox:
    '我理解此工具只会按照我输入的内容填写表格，并不提供法律建议。',
  i765_preview_toggle_show: '显示预览',
  i765_preview_toggle_hide: '隐藏预览',
  i765_preview_inspect_button: '🔍 检查 PDF 字段',
  i765_preview_inspecting: '正在检查…',
  i765_preview_data_title: '将填写到 PDF 中的数据：',
  i765_preview_pdf_fields_title: '将被填写的 PDF 字段名称：',
  i765_download_button: '预览并下载 I-765 PDF',
  i765_preview_modal_title: '预览你的 I-765 表格',
  i765_preview_modal_back: '返回编辑',
  i765_preview_modal_download: '下载 PDF',
  i765_preview_modal_warning:
    '⚠️ 重要：请仔细检查表格，在下载之前确认所有信息正确。如发现错误，你可以返回修改。',

  label_reason: '申请原因',
  helper_reason: '这也告知移民局应将您的申请归入哪个类别。',

  opt_initial_title: '首次申请许可',
  opt_initial_desc: '我以前从未申请过工作许可。',
  opt_replacement_title: '补办丢失的卡',
  opt_replacement_desc: '我之前的卡已丢失、被盗或损坏。',

  error_required: '此栏为必填项',
  error_zip: '邮政编码必须是 5 位数字',

  legal_disclaimer: '我们不是律师。这是一个自助工具。',
};


