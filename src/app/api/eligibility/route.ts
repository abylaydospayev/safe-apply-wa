import { NextResponse } from 'next/server';
import { calculateEligibility, type EligibilityRequest } from '@/services/eligibility/eligibility';

// API Route: Stateless eligibility calculation
// No PII is stored. Request comes in, calculation runs, response goes out. Data is never persisted.
export async function POST(request: Request) {
  try {
    const body: EligibilityRequest = await request.json();
    const result = calculateEligibility(body);
    return NextResponse.json(result);
  } catch (error) {
    return NextResponse.json({ error: 'Invalid Request' }, { status: 400 });
  }
}