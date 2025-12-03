// Washington State 2025 Benefit Eligibility Rules
// This logic runs server-side (API route) but contains no PII storage.

export const WA_LIMITS_2025 = {
  // Source: DSHS Basic Food (200% FPL) - Eff. Oct 1, 2025
  SNAP_200_FPL: {
    1: 2608,
    2: 3525,
    3: 4442,
    4: 5358,
    5: 6275,
    6: 7192,
    extra: 917,
  },
  // Source: HCA Apple Health Adult (138% FPL) - Eff. Apr 1, 2025
  APPLE_HEALTH_138_FPL: {
    1: 1780,
    2: 2433,
    3: 3065,
    4: 3697,
    5: 4330,
    6: 4962,
    extra: 632,
  },
};

export type ImmigrationStatus = 'citizen' | 'green_card' | 'refugee' | 'undocumented' | 'other_visa';

export interface EligibilityRequest {
  householdSize: number;
  monthlyIncome: number;
  immigrationStatus: ImmigrationStatus;
  hasChildren: boolean;
}

export interface EligibleProgram {
  id: string;
  name: string;
  description: string;
  apply_url: string;
  badge: string;
}

export interface EligibilityResult {
  eligiblePrograms: EligibleProgram[];
  warnings: string[];
  incomeLimitUsed: {
    snap: number;
    health: number;
  };
}

export function calculateEligibility(request: EligibilityRequest): EligibilityResult {
  const { householdSize, monthlyIncome, immigrationStatus, hasChildren } = request;

  const eligiblePrograms: EligibleProgram[] = [];
  const warnings: string[] = [];

  // --- HELPER: Get Limits ---
  const size = Math.min(householdSize, 6); // Cap lookup at 6
  const extraPeople = Math.max(0, householdSize - 6);

  const snapBase = WA_LIMITS_2025.SNAP_200_FPL[size as keyof typeof WA_LIMITS_2025.SNAP_200_FPL];
  const snapLimit = snapBase + extraPeople * WA_LIMITS_2025.SNAP_200_FPL.extra;

  const healthBase =
    WA_LIMITS_2025.APPLE_HEALTH_138_FPL[size as keyof typeof WA_LIMITS_2025.APPLE_HEALTH_138_FPL];
  const healthLimit = healthBase + extraPeople * WA_LIMITS_2025.APPLE_HEALTH_138_FPL.extra;

  // --- LOGIC 1: FOOD (SNAP / FAP) ---
  if (monthlyIncome <= snapLimit) {
    if (['citizen', 'green_card', 'refugee'].includes(immigrationStatus)) {
      eligiblePrograms.push({
        id: 'basic_food',
        name: 'Basic Food (SNAP)',
        description: `You qualify for up to ~$292+/mo (for 1 person) for groceries.`,
        apply_url: 'https://www.washingtonconnection.org',
        badge: 'Food Money',
      });
    } else if (immigrationStatus === 'other_visa') {
      eligiblePrograms.push({
        id: 'fap',
        name: 'State Food Assistance (FAP)',
        description: 'State-funded food money for legal immigrants who do not qualify for federal SNAP.',
        apply_url: 'https://www.washingtonconnection.org',
        badge: 'Food Money',
      });
    } else if (immigrationStatus === 'undocumented' && hasChildren) {
      warnings.push("You are not eligible for SNAP, but your US Citizen children ARE.");
      eligiblePrograms.push({
        id: 'snap_child',
        name: 'SNAP (For Your Children)',
        description: 'You can apply on behalf of your children. It is safe and does not hurt your status.',
        apply_url: 'https://www.washingtonconnection.org',
        badge: 'For Kids',
      });
    }
  }

  // --- LOGIC 2: HEALTH (Apple Health) ---
  if (monthlyIncome <= healthLimit) {
    if (['citizen', 'green_card', 'refugee', 'other_visa'].includes(immigrationStatus)) {
      eligiblePrograms.push({
        id: 'apple_health',
        name: 'Apple Health (Medicaid)',
        description: 'Free doctor visits, hospital care, and prescriptions.',
        apply_url: 'https://www.wahealthplanfinder.org',
        badge: 'Free Health',
      });
    } else if (immigrationStatus === 'undocumented') {
      eligiblePrograms.push({
        id: 'apple_health_expansion',
        name: 'Apple Health Expansion',
        description: 'Health coverage for undocumented adults (19+).',
        apply_url: 'https://www.wahealthplanfinder.org',
        badge: 'Waitlist Likely',
      });
      warnings.push(
        "Apple Health Expansion is currently full (capped). You should still apply to get on the waitlist."
      );
    }
  }

  return {
    eligiblePrograms,
    warnings,
    incomeLimitUsed: { snap: snapLimit, health: healthLimit },
  };
}


