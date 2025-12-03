import type { Dictionary } from './en';

export const es: Dictionary = {
  app_title: 'SafeApply',
  start_application: 'Iniciar solicitud',

  home_hero_title_main: 'Creado por inmigrantes,',
  home_hero_title_accent: 'Para inmigrantes',
  home_hero_tagline: 'Descubre beneficios de forma segura y gratuita',
  home_hero_body:
    'Descubre a qué ayuda económica y médica puedes calificar en el estado de Washington. Tus datos nunca salen de tu dispositivo. Sin consecuencias migratorias.',
  home_cta_find_title: '🔴 Buscar beneficios',
  home_cta_find_desc: 'Revisa si calificas para SNAP, Medicaid y más',
  home_cta_forms_title: '🔵 Preparar formularios',
  home_cta_forms_desc: 'Llena formularios de USCIS de forma segura (I-765, I-912, etc.)',
  home_trust_free: '100% Gratis',
  home_trust_no_data: 'No guardamos datos',
  home_trust_safe: 'Seguro para inmigrantes',
  home_trust_no_legal: 'Sin asesoría legal',

  // Forms dashboard
  forms_title: 'Preparar formularios',
  forms_subtitle:
    'Llena formularios de USCIS de forma segura. Te ayudamos a escribir tus respuestas en los formularios oficiales.',
  forms_prose_title: 'Pro Se / Sin asesoría legal',
  forms_prose_body:
    'Estas herramientas son llenadoras de formularios, no abogados. Te ayudan a escribir información en los formularios oficiales de USCIS exactamente como tú la das. No dan asesoría legal ni te dicen si debes solicitar o no.',
  forms_status_available: 'Disponible',
  forms_status_coming_soon: 'Próximamente',
  forms_start_form_cta: 'Empezar formulario →',
  forms_how_title: 'Cómo funciona',
  forms_how_step1: 'Respondes preguntas en lenguaje sencillo (no en jerga del gobierno).',
  forms_how_step2: 'Llenamos el formulario oficial de USCIS con tus respuestas exactas.',
  forms_how_step3: 'Descargas un PDF listo para firmar.',
  forms_how_step4:
    'Todo el procesamiento ocurre en tu navegador: tus datos nunca salen de tu dispositivo.',

  // Forms dashboard - per-form titles/descriptions
  forms_i765_title: 'I-765: Permiso de trabajo',
  forms_i765_desc: 'Solicitud de autorización de empleo. Obtén permiso para trabajar legalmente en EE. UU.',
  forms_i912_title: 'I-912: Exención de tarifas',
  forms_i912_desc:
    'Pide una exención de las tarifas de USCIS si no puedes pagarlas.',
  forms_ar11_title: 'AR-11: Cambio de dirección',
  forms_ar11_desc:
    'Notifica a USCIS cuando te mudes. Es obligatorio dentro de los 10 días posteriores a la mudanza.',
  forms_g639_title: 'G-639: Solicitud FOIA',
  forms_g639_desc:
    'Solicita copias de tus registros de inmigración en poder de USCIS.',

  // I-765 form page
  i765_title: 'Asistente para permiso de trabajo (I-765)',
  i765_intro:
    'Esta herramienta es un llenador de formularios, no un abogado. Te ayuda a escribir información en el formulario oficial I-765 de USCIS. No da asesoría legal.',
  i765_prose_title: 'Pro Se / Sin asesoría legal',
  i765_prose_intro: 'Al usar esta herramienta, entiendes que:',
  i765_prose_bullet1: 'Te estás representando a ti mismo/a (pro se).',
  i765_prose_bullet2:
    'Esta herramienta solo llena el formulario con el texto exacto que tú escribes.',
  i765_prose_bullet3:
    'No te dice si debes o no solicitar ningún beneficio de inmigración.',
  i765_part1_title: 'Parte 1. Razón de la solicitud',
  i765_part1_helper: 'Estoy solicitando (marca solo una opción):',
  i765_part1_opt_initial: 'Permiso inicial para aceptar empleo',
  i765_part1_opt_replacement:
    'Reemplazo de un documento de autorización de empleo perdido, robado o dañado',
  i765_part1_opt_renewal: 'Renovación de mi autorización de empleo',

  // I-765 Part 2 – Names & other names
  i765_part2_title: 'Parte 2. Tu nombre legal completo',
  i765_label_first_name: 'Nombre (de pila)',
  i765_label_last_name: 'Apellido',
  i765_label_middle_name: 'Segundo nombre',
  i765_label_has_other_names: 'He usado otros nombres en el pasado',
  i765_label_other_name1: 'Nombre 1',
  i765_label_other_name2: 'Nombre 2 (opcional)',
  i765_placeholder_first: 'Nombre',
  i765_placeholder_middle: 'Segundo',
  i765_placeholder_last: 'Apellido',

  // I-765 mailing, demographics, contact & preview (titles/buttons)
  i765_section_mailing_title: 'Dirección postal',
  i765_section_physical_same_label: 'Mi dirección física es la misma que mi dirección postal',
  i765_section_other_info_title: 'Otra información',
  i765_section_citizenship_title: 'País o países de ciudadanía o nacionalidad',
  i765_section_birth_title: 'Lugar de nacimiento',
  i765_section_arrival_title: 'Información sobre tu última entrada a Estados Unidos',
  i765_section_eligibility_title: 'Categoría de elegibilidad',
  i765_section_eligibility_helper:
    'Escribe la letra y el número correctos para tu categoría de elegibilidad (por ejemplo, (a)(8), (c)(17)(iii)).',
  i765_section_contact_title: 'Información de contacto',
  i765_abc_checkbox:
    'Soy una persona salvadoreña o guatemalteca elegible para beneficios bajo el acuerdo ABC.',
  i765_permission_checkbox:
    'Entiendo que esta herramienta llena el formulario exactamente como yo escribo la información y no da asesoría legal.',
  i765_preview_toggle_show: 'Mostrar vista previa',
  i765_preview_toggle_hide: 'Ocultar vista previa',
  i765_preview_inspect_button: '🔍 Revisar campos del PDF',
  i765_preview_inspecting: 'Revisando...',
  i765_preview_data_title: 'Datos que se llenarán en el PDF:',
  i765_preview_pdf_fields_title: 'Nombres de campos de PDF que se llenarán:',
  i765_download_button: 'Ver y descargar el PDF I-765',
  i765_preview_modal_title: 'Vista previa de tu formulario I-765',
  i765_preview_modal_back: 'Regresar para editar',
  i765_preview_modal_download: 'Descargar PDF',
  i765_preview_modal_warning:
    '⚠️ Importante: Revisa tu formulario con cuidado. Asegúrate de que toda la información sea correcta antes de descargar. Puedes regresar a editar si ves algún error.',

  // Review card
  i765_review_title: 'Revisa tu información',
  i765_review_full_name: 'Nombre completo',
  i765_review_a_number: 'Número A (A-Number)',
  i765_review_mailing_address: 'Dirección postal',
  i765_review_ssn: 'Número de Seguro Social',
  i765_review_dob: 'Fecha de nacimiento',
  i765_review_eligibility: 'Categoría de elegibilidad',
  i765_review_contact: 'Información de contacto',
  i765_review_email_label: 'Correo electrónico',
  i765_review_phone_label: 'Teléfono',
  i765_review_not_specified: 'No especificado',
  i765_review_not_provided: 'No proporcionado',
  i765_review_warning:
    '⚠️ Importante: Revisa toda la información con mucho cuidado. Un error en tu número A o en tu número de Seguro Social puede causar el rechazo de tu solicitud. Después de descargar el PDF, no podrás cambiarlo sin empezar de nuevo.',

  // I-765 field labels (mailing, demographics, contact, etc.)
  i765_label_in_care: 'A nombre de (si aplica)',
  i765_label_street: 'Número y nombre de la calle',
  i765_label_apt_line: 'Apto / Ste / Piso',
  i765_label_city: 'Ciudad',
  i765_label_state: 'Estado',
  i765_label_zip: 'Código ZIP',
  i765_option_apt: 'Apto',
  i765_option_ste: 'Ste',
  i765_option_flr: 'Piso',
  i765_placeholder_apt_number: 'Número',
  i765_placeholder_state: 'WA',

  i765_label_a_number: 'Número de registro de extranjero (A-Number)',
  i765_label_uscis_account: 'Número de cuenta en línea de USCIS',
  i765_label_sex: 'Sexo',
  i765_option_male: 'Hombre',
  i765_option_female: 'Mujer',
  i765_label_marital_status: 'Estado civil',
  i765_option_single: 'Soltero/a',
  i765_option_married: 'Casado/a',
  i765_option_divorced: 'Divorciado/a',
  i765_option_widowed: 'Viudo/a',
  i765_label_prev_filed: '¿Has presentado el Formulario I-765 antes?',
  i765_label_ssa_issued: '¿La SSA (Seguridad Social) te ha emitido antes una tarjeta de Seguro Social?',
  i765_label_ssn: 'Número de Seguro Social (SSN)',
  i765_label_ssn_app: 'Solicitud de tarjeta de Seguro Social',
  i765_label_wants_ssn: '¿Quieres que la SSA te emita una tarjeta de Seguro Social?',
  i765_yes: 'Sí',
  i765_no: 'No',

  i765_label_country1: 'País 1',
  i765_label_country2: 'País 2 (si aplica)',

  i765_label_birth_city: 'Ciudad / Pueblo / Aldea',
  i765_label_birth_province: 'Estado / Provincia',
  i765_label_birth_country: 'País',
  i765_label_birth_dob: 'Fecha de nacimiento (mm/dd/aaaa)',

  i765_label_i94: 'Número de Formulario I-94',
  i765_label_passport_number: 'Número de pasaporte',
  i765_label_travel_doc: 'Número de documento de viaje',
  i765_label_passport_country: 'País que emitió el pasaporte',
  i765_label_passport_exp: 'Fecha de vencimiento del pasaporte (mm/dd/aaaa)',
  i765_label_last_arrival_date: 'Fecha de la última entrada (mm/dd/aaaa)',
  i765_label_last_arrival_place: 'Lugar de la última entrada',
  i765_label_status_last_arrival: 'Estatus migratorio en la última entrada',
  i765_label_status_current: 'Estatus migratorio actual',
  i765_label_sevis: 'Número SEVIS (si aplica)',

  i765_part3_title: 'Parte 3. Declaración del solicitante',
  i765_part3_q_read_english: '¿Puedes leer y entender inglés?',
  i765_part3_opt_read_yes: 'Sí, puedo leer y entender inglés',
  i765_part3_opt_read_no: 'No, necesito un intérprete',
  i765_part3_label_interp_language: 'Idioma del intérprete',
  i765_part3_helped_title: 'Alguien me ayudó a preparar esta solicitud',

  i765_label_daytime_phone: 'Número de teléfono (día)',
  i765_label_mobile_phone: 'Número de teléfono móvil (si aplica)',
  i765_label_email: 'Correo electrónico (si aplica)',

  i765_debug_label:
    'Modo debug: Muestra texto rojo y rejilla para verificar la alineación (solo para desarrollo)',

  i765_privacy_footer:
    'Privacidad por diseño: Tus respuestas se procesan solo en tu navegador. Esta aplicación no envía los datos de tu I-765 a ningún servidor. Cerrar esta pestaña elimina tus datos para siempre. Sin base de datos. Sin almacenamiento.',
  // Screener / benefits checker
  title: 'SafeApply WA 🌲',
  subtitle: 'Revisa tus beneficios con seguridad. No guardamos tus datos.',
  stepLabel: 'Paso 1 · Revisa tus beneficios',
  languageToggleLabel: 'Idioma',
  english: 'English',
  spanish: 'Español',
  formAriaLabel: 'Formulario para revisar beneficios',
  householdSectionTitle: 'Sobre tu hogar',
  householdSizeLabel: 'Tamaño del hogar',
  peopleSuffix: 'Personas',
  monthlyIncomeLabel: 'Ingreso mensual (antes de impuestos)',
  incomeHelper:
    'Antes de impuestos · incluye todos los trabajos en tu hogar para un mes típico.',
  zipLabel: 'Código ZIP (opcional)',
  zipHelper:
    'Solo para estadísticas anónimas. Nunca guardamos nombres, números de seguro social ni direcciones.',
  immigrationStatusLabel: 'Estatus migratorio',
  statusGreenCard: 'Green Card (residente permanente)',
  statusCitizen: 'Ciudadano/a de EE. UU.',
  statusRefugee: 'Refugiado/a o asilado/a',
  statusUndocumented: 'Indocumentado/a · Sin estatus',
  statusOtherVisa: 'Otra visa (estudiante / trabajo)',
  childrenLabel: '¿Tienes hijos menores de 18 años?',
  checkButton: 'Ver a qué puedes calificar',
  checkingButton: 'Revisando...',
  warningTitle: 'Aviso importante',
  eligibleHeading: 'Probablemente calificas para {count} programas.',
  noProgramsMessage:
    'Según estos cálculos, puede que no califiques para SNAP o Apple Health en este momento.',
  immigrationSafetyTitle: 'Seguridad de inmigración',
  immigrationSafetyBody:
    'Solicitar SNAP (estampillas de comida) o Apple Health (Medicaid) NO afecta tu posibilidad de obtener la Residencia o la Ciudadanía estadounidense.',
  immigrationSafetySource: '(Fuente: regla de "carga pública" de USCIS, 2025)',
  shareWithFriend: 'Compartir con un amigo',

  label_reason: 'Razón para aplicar',
  helper_reason: 'Esto le dice a USCIS en qué fila poner su solicitud.',

  opt_initial_title: 'Permiso inicial',
  opt_initial_desc: 'Nunca he solicitado autorización de trabajo antes.',
  opt_replacement_title: 'Reemplazo de tarjeta perdida',
  opt_replacement_desc: 'Mi tarjeta anterior se perdió, fue robada o dañada.',

  error_required: 'Este campo es obligatorio',
  error_zip: 'El código postal debe tener 5 dígitos',

  legal_disclaimer: 'No somos abogados. Esta es una herramienta de autoayuda.',
};


