import { PDFDocument, StandardFonts, TextAlignment } from 'pdf-lib';

interface OtherName {
  firstName: string;
  lastName: string;
  middleName?: string;
}

interface AdditionalInfo {
  page: string;
  part: string;
  item: string;
  description: string;
}

interface UserData {
  // Part 1: Reason
  reason?: 'initial' | 'replacement' | 'renewal';

  // Part 2: Core Bio
  lastName: string;
  firstName: string;
  middleName: string;
  otherNames?: OtherName[];

  // Mailing Address
  careOf?: string;
  address: string;
  apt?: string;
  aptType?: 'apt' | 'ste' | 'flr';
  city: string;
  state: string;
  zip: string;

  // Physical Address (conditional)
  sameAddress?: boolean;
  physAddress?: string;
  physApt?: string;
  physAptType?: 'apt' | 'ste' | 'flr';
  physCity?: string;
  physState?: string;
  physZip?: string;

  // Demographics
  aNumber?: string;
  uscisAccount?: string;
  gender?: 'male' | 'female';
  maritalStatus?: 'single' | 'married' | 'divorced' | 'widowed';
  prevFiled?: boolean;
  hasSSN?: boolean;
  ssn?: string;

  // SSN Application (conditional)
  wantsSSN?: boolean;
  consentSSN?: boolean;
  fatherLastName?: string;
  fatherFirstName?: string;
  motherLastName?: string;
  motherFirstName?: string;

  // Citizenship
  countryCitizenship1?: string;
  countryCitizenship2?: string;

  // Birth Info
  birthCity?: string;
  birthProvince?: string;
  birthCountry?: string;
  dob?: string; // mm/dd/yyyy

  // Arrival Info
  i94Number?: string;
  passportNumber?: string;
  travelDocNumber?: string;
  passportCountry?: string;
  passportExpiration?: string; // mm/dd/yyyy
  lastArrivalDate?: string; // mm/dd/yyyy
  lastArrivalPlace?: string;
  statusLastArrival?: string;
  statusCurrent?: string;
  sevisNumber?: string;

  // Eligibility
  category1?: string;
  category2?: string;
  category3?: string;
  stemDegree?: string;
  stemEmployerName?: string;
  stemEVerify?: string;
  h4Receipt?: string;
  c8Arrest?: boolean;
  c35Receipt?: string;
  c35Arrest?: boolean;

  // Part 3: Applicant Statement
  speaksEnglish?: boolean; // If false, needs interpreter
  interpreterLanguage?: string;
  hasPreparer?: boolean; // If true, fill Part 5
  preparerName?: string; // For inline preparer name in Part 3

  // Contact Info
  daytimePhone?: string;
  mobilePhone?: string;
  email?: string;
  abcSettlement?: boolean;

  // Interpreter Info (conditional)
  interpreterLastName?: string;
  interpreterFirstName?: string;
  interpreterOrg?: string;
  interpreterAddress?: string;
  interpreterApt?: string;
  interpreterAptType?: 'apt' | 'ste' | 'flr';
  interpreterCity?: string;
  interpreterState?: string;
  interpreterZip?: string;
  interpreterProvince?: string;
  interpreterPostalCode?: string;
  interpreterCountry?: string;
  interpreterPhoneDay?: string;
  interpreterPhoneMobile?: string;
  interpreterEmail?: string;

  // Preparer Info (conditional)
  preparerLastName?: string;
  preparerFirstName?: string;
  preparerBusiness?: string;
  preparerAddress?: string;
  preparerApt?: string;
  preparerAptType?: 'apt' | 'ste' | 'flr';
  preparerCity?: string;
  preparerState?: string;
  preparerZip?: string;
  preparerProvince?: string;
  preparerPostalCode?: string;
  preparerCounty?: string;
  preparerPhone?: string;
  preparerMobile?: string;
  preparerEmail?: string;
  preparerIsAttorney?: boolean;
  attorneyExtends?: boolean;

  // Part 6: Additional Info (dynamic)
  additionalInfo?: AdditionalInfo[];

  // System
  isPermissionAccepted: boolean;
}

// Helper to get only digits (removes "A", dashes, spaces, etc.)
// Used for comb fields where the PDF's comb feature handles spacing automatically
function getOnlyDigits(text: string | undefined): string {
  if (!text) return '';
  // Remove all non-digit characters (removes "A-", dashes, spaces, etc.)
  return text.replace(/\D/g, '');
}

// Helper to set consistent font size for a field
function setFieldFontSize(field: any, font: any, fontSize: number = 9, isDebug = false) {
  try {
    const acroField = (field as any).acroField;
    if (acroField) {
      const currentAppearance = acroField.getDefaultAppearance();
      if (currentAppearance) {
        // Replace font size in default appearance (format: "/FontName fontSize Tf")
        const newAppearance = currentAppearance.replace(/(\d+\.?\d*)\s+Tf/g, `${fontSize} Tf`);
        acroField.setDefaultAppearance(newAppearance);
      } else {
        // If no default appearance, set one with specified font size
        // Determine font name based on font type (Helvetica or Courier)
        // We'll use a simple check: if font has a name property, use it, otherwise default to Helvetica
        const fontName = 'Helvetica'; // Default to Helvetica (official form font)
        acroField.setDefaultAppearance(`/${fontName} ${fontSize} Tf 0 g`);
      }
    }
  } catch (sizeErr: any) {
    // Font size adjustment is optional - continue without it if it fails
    if (isDebug) {
      console.warn(`Note: Could not adjust font size, using default`);
    }
  }
}

// Helper to safely set text field with Helvetica font (matches official USCIS form)
function setTextField(
  form: any,
  fieldName: string,
  value: string | undefined,
  font: any,
  isDebug = false,
  centerAlign = false
) {
  if (!value) return;
  try {
    const field = form.getTextField(fieldName);
    // Apply Helvetica font to match official form style
    field.updateAppearances(font);
    // Set consistent font size (9) - larger for better readability
    setFieldFontSize(field, font, 9, isDebug);
    // Center align if requested (for single-character fields like eligibility category)
    if (centerAlign) {
      try {
        // Set alignment to center using pdf-lib's TextAlignment
        field.setAlignment(TextAlignment.Center);
      } catch (alignErr: any) {
        // Alignment is optional - continue if it fails
        if (isDebug) {
          console.warn(`Note: Could not set alignment for ${fieldName}:`, alignErr.message);
        }
      }
    }
    // Set the text value
    field.setText(value);
    if (isDebug) {
      console.log(`✅ Set field "${fieldName}" to "${value}" (Helvetica font size 9${centerAlign ? ', centered' : ''})`);
    }
  } catch (err: any) {
    if (isDebug) {
      console.warn(`❌ Field "${fieldName}" not found:`, err.message);
    }
  }
}

// Helper to set text field for comb fields (A-Number, USCIS Account Number)
// The PDF's "Comb" feature automatically spaces characters evenly across boxes
// We just need to send raw digits - no dashes, no spaces, no "A" prefix
function setGridField(
  form: any,
  fieldName: string,
  value: string | undefined,
  font: any,
  isDebug = false
) {
  if (!value) return;
  
  // Get only digits (removes "A-", dashes, spaces, etc.)
  // Example: "A-123-456-789" becomes "123456789"
  const cleanDigits = getOnlyDigits(value);
  if (!cleanDigits) return;
  
  try {
    const field = form.getTextField(fieldName);
    
    // Apply Courier font (monospaced ensures even character width)
    field.updateAppearances(font);
    
    // Set font size (9) for better visibility
    setFieldFontSize(field, font, 9, isDebug);
    
    // Just set the raw digits - the PDF's "Comb" feature handles spacing automatically!
    // The comb property will distribute each digit into its own box
    field.setText(cleanDigits);
    
    if (isDebug) {
      console.log(
        `✅ Set comb field "${fieldName}" to "${cleanDigits}" (raw digits only, comb feature handles spacing, Courier font size 9)`
      );
    }
  } catch (err: any) {
    if (isDebug) {
      console.warn(`❌ Comb field "${fieldName}" not found or failed:`, err.message);
    }
  }
}

// Helper to safely check checkbox
function checkBox(form: any, fieldName: string, isDebug = false) {
  try {
    const field = form.getCheckBox(fieldName);
    field.check();
    if (isDebug) {
      console.log(`✅ Checked box "${fieldName}"`);
    }
  } catch (err: any) {
    if (isDebug) {
      console.warn(`❌ Checkbox "${fieldName}" not found:`, err.message);
    }
  }
}

// Client-side PDF generation: All processing happens in the browser.
// Data never leaves the user's device. Closing the tab = data is gone forever.
export async function generateI765(data: UserData, isDebug = false) {
  const url = '/forms/i-765-flat-smart-comb.pdf'; // Comb-enabled PDF - spacing handled automatically
  const existingPdfBytes = await fetch(url).then((res) => res.arrayBuffer());

  const pdfDoc = await PDFDocument.load(existingPdfBytes);
  
  // Embed fonts to match official USCIS form style
  // Helvetica is the standard font used in official USCIS forms
  const helveticaFont = await pdfDoc.embedFont(StandardFonts.Helvetica);
  // Courier for comb fields (monospaced ensures even spacing in segmented boxes)
  const courierFont = await pdfDoc.embedFont(StandardFonts.Courier);
  
  // Check if PDF has form fields
  let form;
  try {
    form = pdfDoc.getForm();
    const fields = form.getFields();
    
    if (isDebug) {
      console.log('=== PDF FIELD INSPECTION ===');
      console.log(`Total fields found: ${fields.length}`);
      console.log('Field names:');
      fields.forEach((field: any) => {
        console.log(`  - ${field.getName()} (${field.constructor.name})`);
      });
      console.log('============================');
    }
    
    if (fields.length === 0) {
      console.warn('⚠️ PDF has no form fields! This might be a flat PDF. Field filling will not work.');
    }
  } catch (err: any) {
    console.error('❌ Failed to get form from PDF:', err.message);
    throw new Error('PDF does not have form fields. Please use a PDF with form fields.');
  }

  // If user didn't accept the disclaimer, bail out (extra safety)
  if (!data.isPermissionAccepted) {
    throw new Error('Permission not accepted');
  }

  // ============================================
  // ✅ ALWAYS FILL: Part 1 - Reason for Applying
  // ============================================
  if (data.reason === 'initial') {
    checkBox(form, 'CheckBox-reasonInitial-page1-part1_1a', isDebug);
  } else if (data.reason === 'replacement') {
    checkBox(form, 'CheckBox-reasonReplacement-page1-part1_1b', isDebug);
  } else if (data.reason === 'renewal') {
    checkBox(form, 'CheckBox-reasonRenewal-page1-part1_1b', isDebug);
  }

  // ============================================
  // ✅ ALWAYS FILL: Part 2 - Core Bio & Address
  // ============================================

  // Names
  setTextField(form, 'Text-last_name-page1-part2_1a', data.lastName, helveticaFont, isDebug);
  setTextField(form, 'Text-first_name-page1-part2_1b', data.firstName, helveticaFont, isDebug);
  setTextField(form, 'Text-middle_name-page1-part2_1c', data.middleName, helveticaFont, isDebug);

  // Other Names (fill in order: 2, 3, 4)
  if (data.otherNames && data.otherNames.length > 0) {
    if (data.otherNames[0]) {
      setTextField(form, 'Text-last_name-page1-part2_2a', data.otherNames[0].lastName, helveticaFont, isDebug);
      setTextField(form, 'Text-first_name-page1-part2_2b', data.otherNames[0].firstName, helveticaFont, isDebug);
      setTextField(form, 'Text-middle_name-page1-part2_2c', data.otherNames[0].middleName, helveticaFont, isDebug);
    }
    if (data.otherNames[1]) {
      setTextField(form, 'Text-last_name-page1-part2_3a', data.otherNames[1].lastName, helveticaFont, isDebug);
      setTextField(form, 'Text-first_name-page1-part2_3b', data.otherNames[1].firstName, helveticaFont, isDebug);
      setTextField(form, 'Text-middle_name-page1-part2_3c', data.otherNames[1].middleName, helveticaFont, isDebug);
    }
    if (data.otherNames[2]) {
      setTextField(form, 'Text-last_name-page1-part2_4a', data.otherNames[2].lastName, helveticaFont, isDebug);
      setTextField(form, 'Text-first_name-page1-part2_4b', data.otherNames[2].firstName, helveticaFont, isDebug);
      setTextField(form, 'Text-middle_name-page1-part2_4c', data.otherNames[2].middleName, helveticaFont, isDebug);
    }
  }

  // Mailing Address
  setTextField(form, 'Text-careOf-page2-part2_5a', data.careOf, helveticaFont, isDebug);
  setTextField(form, 'Text-address-page2-part2_5b', data.address, helveticaFont, isDebug);
  setTextField(form, 'Text-aptNumber-page2-part2_5c', data.apt, helveticaFont, isDebug);
  if (data.aptType === 'apt') checkBox(form, 'CheckBox-aptCheckbox-page2-part2_5c', isDebug);
  if (data.aptType === 'ste') checkBox(form, 'CheckBox-steCheckbox-page2-part2_5c', isDebug);
  if (data.aptType === 'flr') checkBox(form, 'CheckBox-flrCheckbox-page2-part2_5c', isDebug);
  setTextField(form, 'Text-city-page2-part2_5d', data.city, helveticaFont, isDebug);
  setTextField(form, 'Text-state-page2-part2_5e', data.state, helveticaFont, isDebug);
  setTextField(form, 'Text-zip-page2-part2_5e', data.zip, helveticaFont, isDebug);

  // Same Address Checkbox
  if (data.sameAddress === true) checkBox(form, 'CheckBox-sameAddressYes-page2-part2_6', isDebug);
  if (data.sameAddress === false) checkBox(form, 'CheckBox-sameAddressNo-page2-part2_6', isDebug);

  // Demographics
  // A-Number: Grid field - use Courier font and spaced digits (PDF has "A-" pre-printed)
  setGridField(form, 'Text-aNumber-page2-part2_8', data.aNumber, courierFont, isDebug);
  // USCIS Account Number: Grid field - use Courier font (monospaced) for comb fields
  setGridField(form, 'Text-uscisAccount-page2-part2_9', data.uscisAccount, courierFont, isDebug);

  if (data.gender === 'male') checkBox(form, 'CheckBox-genderMale-page2-part2_10', isDebug);
  if (data.gender === 'female') checkBox(form, 'CheckBox-genderFemale-page2-part2_10', isDebug);

  if (data.maritalStatus === 'single') checkBox(form, 'CheckBox-statusSingle-page2-part2_11', isDebug);
  if (data.maritalStatus === 'married') checkBox(form, 'CheckBox-statusMarried-page2-part2_11', isDebug);
  if (data.maritalStatus === 'divorced') checkBox(form, 'CheckBox-statusDivorced-page2-part2_11', isDebug);
  if (data.maritalStatus === 'widowed') checkBox(form, 'CheckBox-statusWidowed-page2-part2_11', isDebug);

  if (data.prevFiled === true) checkBox(form, 'CheckBox-prevFiledYes-page2-part2_12', isDebug);
  if (data.prevFiled === false) checkBox(form, 'CheckBox-prevFiledNo-page2-part2_12', isDebug);

  if (data.hasSSN === true) checkBox(form, 'CheckBox-hasSSNYes-page2-part2_13', isDebug);
  if (data.hasSSN === false) checkBox(form, 'CheckBox-hasSSNNo-page2-part2_13', isDebug);
  // SSN: send raw digits only (no dashes) for maximum scanner compatibility
  const cleanSSN = getOnlyDigits(data.ssn);
  if (cleanSSN) {
    setTextField(form, 'Text-ssn-page2-part2_13b', cleanSSN, helveticaFont, isDebug);
  }

  // Parents (always fill if provided)
  setTextField(form, 'Text-fatherLastName-page2-part2_16a', data.fatherLastName, helveticaFont, isDebug);
  setTextField(form, 'Text-fatherFirstName-page2-part2_16b', data.fatherFirstName, helveticaFont, isDebug);
  setTextField(form, 'Text-motherLastName-page2-part2_17a', data.motherLastName, helveticaFont, isDebug);
  setTextField(form, 'Text-motherFirstName-page2-part2_17b', data.motherFirstName, helveticaFont, isDebug);

  // Citizenship
  setTextField(form, 'Text-countryCitizenship1-page2-part2_18a', data.countryCitizenship1, helveticaFont, isDebug);
  setTextField(form, 'Text-countryCitizenship2-page2-part2_18b', data.countryCitizenship2, helveticaFont, isDebug);

  // Birth Info
  setTextField(form, 'Text-birthCity-page3-part2_19a', data.birthCity, helveticaFont, isDebug);
  setTextField(form, 'Text-birthProvince-page3-part2_19b', data.birthProvince, helveticaFont, isDebug);
  setTextField(form, 'Text-birthCountry-page3-part2_19c', data.birthCountry, helveticaFont, isDebug);
  setTextField(form, 'Text-dob-page3-part2_20', data.dob, helveticaFont, isDebug);

  // Arrival Info
  setTextField(form, 'Text-i94Number-page3-part2_21a', data.i94Number, helveticaFont, isDebug);
  setTextField(form, 'Text-passportNumber-page3-part2_21b', data.passportNumber, helveticaFont, isDebug);
  setTextField(form, 'Text-travelDocNumber-page3-part2_21c', data.travelDocNumber, helveticaFont, isDebug);
  setTextField(form, 'Text-passportCountry-page3-part2_21d', data.passportCountry, helveticaFont, isDebug);
  setTextField(form, 'Text-passportExpiration-page3-part2_21e', data.passportExpiration, helveticaFont, isDebug);
  setTextField(form, 'Text-lastArrivalDate-page3-part2_22', data.lastArrivalDate, helveticaFont, isDebug);
  setTextField(form, 'Text-lastArrivalPlace-page3-part2_23', data.lastArrivalPlace, helveticaFont, isDebug);
  setTextField(form, 'Text-statusLastArrival-page3-part2_24', data.statusLastArrival, helveticaFont, isDebug);
  setTextField(form, 'Text-statusCurrent-page3-part2_25', data.statusCurrent, helveticaFont, isDebug);
  // SEVIS Number: Has "N-" prefix printed on form, so send only digits
  const cleanSevis = getOnlyDigits(data.sevisNumber);
  if (cleanSevis) {
    setTextField(form, 'Text-sevisNumber-page3-part2_26', cleanSevis, helveticaFont, isDebug);
  }

  // Eligibility Category - center align single character fields
  setTextField(form, 'Text-category1-page3-part2_27', data.category1, helveticaFont, isDebug, true);
  setTextField(form, 'Text-category2-page3-part2_27', data.category2, helveticaFont, isDebug, true);
  setTextField(form, 'Text-category3-page3-part2_27', data.category3, helveticaFont, isDebug, true);

  // Conditional Eligibility Fields (only fill if category matches)
  if (data.category1 === 'c' && data.category2 === '3' && data.category3 === 'C') {
    // STEM OPT
    setTextField(form, 'Text-stemDegree-page3-part2_28a', data.stemDegree, helveticaFont, isDebug);
    setTextField(form, 'Text-stemEmployerName-page3-part2_28b', data.stemEmployerName, helveticaFont, isDebug);
    setTextField(form, 'Text-stemEVerify-page3-part2_28c', data.stemEVerify, helveticaFont, isDebug);
  }
  if (data.category1 === 'c' && data.category2 === '2' && data.category3 === '6') {
    // H-4
    setTextField(form, 'Text-h4Receipt-page3-part2_29', data.h4Receipt, helveticaFont, isDebug);
  }
  if (data.category1 === 'c' && data.category2 === '8') {
    // (c)(8) Asylum
    if (data.c8Arrest === true) checkBox(form, 'CheckBox-c8ArrestYes-page3-part2_30', isDebug);
    if (data.c8Arrest === false) {
      // Note: form.txt only shows c8ArrestYes, assuming there's a No option
      // If not, this will silently fail
      try {
        form.getCheckBox('CheckBox-c8ArrestNo-page3-part2_30').check();
        if (isDebug) console.log('✅ Checked box "CheckBox-c8ArrestNo-page3-part2_30"');
      } catch (err: any) {
        if (isDebug) console.warn('❌ Checkbox "CheckBox-c8ArrestNo-page3-part2_30" not found:', err.message);
      }
    }
  }
  if (data.category1 === 'c' && (data.category2 === '3' && data.category3 === '5') || (data.category2 === '3' && data.category3 === '6')) {
    // (c)(35) or (c)(36)
    setTextField(form, 'Text-c35Receipt-page3-part2_31a', data.c35Receipt, helveticaFont, isDebug);
    if (data.c35Arrest === true) checkBox(form, 'CheckBox-c35ArrestYes-page3-part2_31b', isDebug);
    if (data.c35Arrest === false) checkBox(form, 'CheckBox-c35ArrestNo-page3-part2_31b', isDebug);
  }

  // ============================================
  // ✅ ALWAYS FILL: Part 3 - Applicant Statement
  // ============================================
  if (data.speaksEnglish !== false) {
    // Default: English
    checkBox(form, 'CheckBox-appStatementEnglish-page4-part3_1a', isDebug);
  } else {
    // Interpreter mode
    checkBox(form, 'CheckBox-appStatementInterpreter-page4-part3_1b', isDebug);
    setTextField(form, 'Text-interpreterLanguage-page4-part3_1b', data.interpreterLanguage, helveticaFont, isDebug);
  }

  if (data.hasPreparer) {
    checkBox(form, 'CheckBox-appStatementPreparer-page4-part3_2', isDebug);
    setTextField(form, 'Text-preparerNameInline-page4-part3_2', data.preparerName, helveticaFont, isDebug);
  }

  // Contact Info
  setTextField(form, 'Text-appDaytimePhone-page4-part3_3', data.daytimePhone, helveticaFont, isDebug);
  setTextField(form, 'Text-appMobilePhone-page4-part3_4', data.mobilePhone, helveticaFont, isDebug);
  setTextField(form, 'Text-appEmail-page4-part3_5', data.email, helveticaFont, isDebug);
  if (data.abcSettlement) checkBox(form, 'CheckBox-abcSettlement-page4-part3_6', isDebug);

  // Date Signed (auto-fill today)
  const today = new Date();
  const dateStr = `${String(today.getMonth() + 1).padStart(2, '0')}/${String(today.getDate()).padStart(2, '0')}/${today.getFullYear()}`;
  setTextField(form, 'Text-dateSignedApp-page4-part3_7b', dateStr, helveticaFont, isDebug);

  // ❌ NEVER FILL: Signature (must be signed with wet ink)
  // Signature-applicantSignature-page4-part3_7a - SKIPPED

  // ============================================
  // ⚠️ CONDITIONALLY FILL: Physical Address
  // ============================================
  if (data.sameAddress === false) {
    // User answered "No" - mailing and physical are different
    checkBox(form, 'CheckBox-sameAddressNo-page2-part2_6', isDebug);
    setTextField(form, 'Text-physAddress-page2-part2_7a', data.physAddress, helveticaFont, isDebug);
    setTextField(form, 'Text-physAptNumber-page2-part2_7b', data.physApt, helveticaFont, isDebug);
    if (data.physAptType === 'apt') checkBox(form, 'CheckBox-physAddress-page2-part2_7b', isDebug);
    if (data.physAptType === 'ste') checkBox(form, 'CheckBox-physSteCheckbox-page2-part2_7b', isDebug);
    if (data.physAptType === 'flr') checkBox(form, 'CheckBox-physFlrCheckbox-page2-part2_7b', isDebug);
    setTextField(form, 'Text-physCity-page2-part2_7c', data.physCity, helveticaFont, isDebug);
    setTextField(form, 'Text--physState-page2-part2_7d', data.physState, helveticaFont, isDebug); // Note: double dash in field name from form.txt
    setTextField(form, 'Text-physZip-page2-part2_7e', data.physZip, helveticaFont, isDebug);
  } else {
    // User answered "Yes" - same address
    checkBox(form, 'CheckBox-sameAddressYes-page2-part2_6', isDebug);
    // Leave all phys* fields BLANK
  }

  // ============================================
  // ⚠️ CONDITIONALLY FILL: SSN Application
  // ============================================
  if (data.wantsSSN === true) {
    checkBox(form, 'CheckBox-wantsSSNYes-page2-part2_14', isDebug);
    checkBox(form, 'CheckBox-consentSSNYes-page2-part2_15', isDebug);
    // Parents info is already filled above (always fill if provided)
  } else if (data.wantsSSN === false) {
    checkBox(form, 'CheckBox-wantsSSNNo-page2-part2_14', isDebug);
    // If they don't want SSN, check "No" for consent
    checkBox(form, 'CheckBox-consentSSNNo-page2-part2_15', isDebug);
  }

  // ============================================
  // ⚠️ CONDITIONALLY FILL: Interpreter (Part 4)
  // ============================================
  if (data.speaksEnglish === false && data.interpreterLastName) {
    setTextField(form, 'Text-interpreterLastName-page4-part4_1a', data.interpreterLastName, helveticaFont, isDebug);
    setTextField(form, 'Text-interpreterFirstName-page4-part4_1b', data.interpreterFirstName, helveticaFont, isDebug);
    setTextField(form, 'Text-interpreterOrg-page4-part4_2', data.interpreterOrg, helveticaFont, isDebug);
    setTextField(form, 'Text-interpreterAddress-page5-part4_3a', data.interpreterAddress, helveticaFont, isDebug);
    setTextField(form, 'Text-interpreterAptNumber-page5-part4_3b', data.interpreterApt, helveticaFont, isDebug);
    if (data.interpreterAptType === 'apt') checkBox(form, 'CheckBox-interpreterAptCheckbox-page5-part4_3b', isDebug);
    if (data.interpreterAptType === 'ste') checkBox(form, 'CheckBox-interpreterSteCheckbox-page5-part4_3b', isDebug);
    if (data.interpreterAptType === 'flr') checkBox(form, 'CheckBox-interpreterFlrCheckbox-page5-part4_3b', isDebug);
    setTextField(form, 'Text-interpreterCity-page5-part4_3c', data.interpreterCity, helveticaFont, isDebug);
    setTextField(form, 'Text-interpreterState-page5-part4_3d', data.interpreterState, helveticaFont, isDebug);
    setTextField(form, 'Text-interpreterZip-page5-part4_3e', data.interpreterZip, helveticaFont, isDebug);
    setTextField(form, 'Text-interpreterProvince-page5-part4_3f', data.interpreterProvince, helveticaFont, isDebug);
    setTextField(form, 'Text-interpreterPostalCode-page5-part4_3g', data.interpreterPostalCode, helveticaFont, isDebug);
    setTextField(form, 'Text-interpreterCountry-page5-part4_3h', data.interpreterCountry, helveticaFont, isDebug);
    setTextField(form, 'Text-interpreterPhoneDay-page5-part4_4', data.interpreterPhoneDay, helveticaFont, isDebug);
    setTextField(form, 'Text-interpreterPhoneMobile-page5-part4_5', data.interpreterPhoneMobile, helveticaFont, isDebug);
    setTextField(form, 'Text-interpreterEmail-page5-part4_6', data.interpreterEmail, helveticaFont, isDebug);
    // Note: InterpreterCertification is a text field, not a signature
    setTextField(form, 'Text-InterpreterCertification-page5-part4', '', helveticaFont, isDebug); // Leave blank or fill if needed

    // ❌ NEVER FILL: Interpreter Signature
    // Signature-interpreterSignature-page5-part4_7a - SKIPPED
    setTextField(form, 'Text-interpreterDateSigned-page5-part4_7b', dateStr, helveticaFont, isDebug);
  }
  // If speaksEnglish is true, leave ALL interpreter fields blank

  // ============================================
  // ⚠️ CONDITIONALLY FILL: Preparer (Part 5)
  // ============================================
  if (data.hasPreparer === true && data.preparerLastName) {
    // User had a human helper (not just software)
    setTextField(form, 'Text-preparerLastName-page5-part5_1a', data.preparerLastName, helveticaFont, isDebug);
    setTextField(form, 'Text-preparerFirstName-page5-part5_1b', data.preparerFirstName, helveticaFont, isDebug);
    setTextField(form, 'Text-preparerBusiness-page5-part5_2', data.preparerBusiness, helveticaFont, isDebug);
    setTextField(form, 'Text-preparerAddress-page5-part5_3a', data.preparerAddress, helveticaFont, isDebug);
    setTextField(form, 'Text-preparerAptNumber-page5-part5_3b', data.preparerApt, helveticaFont, isDebug);
    if (data.preparerAptType === 'apt') checkBox(form, 'CheckBox-preparerAptCheckbox-page5-part5_3b', isDebug);
    if (data.preparerAptType === 'ste') checkBox(form, 'CheckBox-preparerSteCheckbox-page5-part5_3b', isDebug);
    if (data.preparerAptType === 'flr') checkBox(form, 'CheckBox-preparerFlrCheckbox-page5-part5_3b', isDebug);
    setTextField(form, 'Text-preparerCity-page5-part5_3c', data.preparerCity, helveticaFont, isDebug);
    setTextField(form, 'Text-preparerState-page5-part5_3d', data.preparerState, helveticaFont, isDebug);
    setTextField(form, 'Text-preparerZip-page5-part5_3e', data.preparerZip, helveticaFont, isDebug);
    setTextField(form, 'Text-preparerProvince-page5-part5_3f', data.preparerProvince, helveticaFont, isDebug);
    setTextField(form, 'Text-preparerPostalCode-page5-part5_3g', data.preparerPostalCode, helveticaFont, isDebug);
    setTextField(form, 'Text-preparerCounty-page5-part5_3h', data.preparerCounty, helveticaFont, isDebug);
    setTextField(form, 'Text-preparerPhone-page5-part5_4', data.preparerPhone, helveticaFont, isDebug);
    setTextField(form, 'Text-preparerMobile-page5-part5_5', data.preparerMobile, helveticaFont, isDebug);
    setTextField(form, 'Text-preparerEmail-page5-part5_6', data.preparerEmail, helveticaFont, isDebug);

    if (data.preparerIsAttorney === false) {
      // 7.a: "I am not an attorney..."
      checkBox(form, 'CheckBox-preparerNotAttorney-page6-part5_7a', isDebug);
    } else if (data.preparerIsAttorney === true) {
      // 7.b: "I am an attorney..."
      checkBox(form, 'CheckBox-preparerIsAttorney-page6-part5_7b', isDebug);
      if (data.attorneyExtends === true) checkBox(form, 'CheckBox-attorneyExtends-page6-part5_7b', isDebug);
      if (data.attorneyExtends === false) checkBox(form, 'CheckBox-attorneyDoesNotExtend-page6-part5_7b', isDebug);
    }

    // ❌ NEVER FILL: Preparer Signature
    // Signature-preparerSignature-page6-part5_8a - SKIPPED
    setTextField(form, 'Text-preparerDateSigned-page6-part5_8b', dateStr, helveticaFont, isDebug);
  }
  // If hasPreparer is false (self-help), leave ALL preparer fields blank

  // ============================================
  // 🔁 DYNAMIC FILL: Part 6 - Additional Info
  // ============================================
  if (data.additionalInfo && data.additionalInfo.length > 0) {
    // Fill Part 6 header
    setTextField(form, 'Text-part6LastName-page7-part6_1a', data.lastName, helveticaFont, isDebug);
    setTextField(form, 'Text-part6FirstName-page7-part6_1b', data.firstName, helveticaFont, isDebug);
    // Part 6 A-Number: Also use grid field format if it's a grid
    setGridField(form, 'Text-part6ANumber-page7-part6_1c', data.aNumber, courierFont, isDebug);
    // Note: form.txt shows part6ANumber-page7-part6_2 as well, but it's likely a duplicate

    // Fill rows dynamically (3, 4, 5, 6, 7)
    // Note: form.txt field names are inconsistent - some have full names, some are partial
    const rowMappings = [
      { page: 'Text-part6_3a_Page', part: 'Text-part6_3b_Part-page7-part6_3b', item: 'Text-part6_3c_Item-page7-part6_3c', desc: 'Text-part6_3d_Desc-page7-part6_3d' },
      { page: 'Text-part6_4a_Page', part: 'Text-part6_4a_Part', item: 'Text-part6_4a_Item', desc: 'Text-part6_4d_Desc' },
      { page: 'Text-part6_5a_Page', part: 'Text-part6_5b_Part', item: 'Text-part6_5c_Item', desc: 'Text-part6_5d_Desc' },
      { page: 'Text-part6_6a_Page', part: 'Text-part6_6b_Part', item: 'Text-part6_6c_Item', desc: 'Text-part6_6d_Desc' },
      { page: 'Text-part6_7a_Page', part: 'Text-part6_7b_Part', item: 'Text-part6_7c_Item', desc: 'Text-part6_7d_Desc' },
    ];

    data.additionalInfo.forEach((info, index) => {
      if (index < rowMappings.length) {
        const mapping = rowMappings[index];
        // Part 6 Page/Part/Item fields - center align for single character fields
        setTextField(form, mapping.page, info.page, helveticaFont, isDebug, true);
        setTextField(form, mapping.part, info.part, helveticaFont, isDebug, true);
        setTextField(form, mapping.item, info.item, helveticaFont, isDebug, true);
        // Description field - left align (normal text)
        setTextField(form, mapping.desc, info.description, helveticaFont, isDebug, false);
      }
    });
  }
  // If no additional info, leave Part 6 blank

  // Flatten the form to prevent accidental edits
  // Note: This makes fields un-editable, which is good for final submission
  try {
    form.flatten();
  } catch {
    // If flattening fails, continue anyway
  }

  const pdfBytes = await pdfDoc.save();
  return pdfBytes;
}
