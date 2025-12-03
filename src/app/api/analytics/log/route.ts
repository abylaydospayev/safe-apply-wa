import { NextResponse } from 'next/server';
import { logScreening } from '@/lib/db';

function incomeToBracket(income: number): string {
  if (!Number.isFinite(income) || income < 0) return 'unknown';
  if (income < 2000) return '<$2000';
  if (income < 4000) return '$2000–$3999';
  if (income < 6000) return '$4000–$5999';
  return '$6000+';
}

function mapProgramIdsToSlugs(ids: string[] | undefined | null): string[] {
  if (!Array.isArray(ids)) return [];

  const slugs = new Set<string>();

  for (const id of ids) {
    if (['basic_food', 'fap', 'snap_child'].includes(id)) {
      slugs.add('snap');
    } else if (['apple_health', 'apple_health_expansion'].includes(id)) {
      slugs.add('apple_health');
    }
  }

  return Array.from(slugs);
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const income = Number(body.income);
    const householdSize = Number(body.householdSize);
    const zip = typeof body.zip === 'string' ? body.zip.slice(0, 10) : null;
    const eligibleProgramIds = Array.isArray(body.eligibleProgramIds) ? body.eligibleProgramIds : [];

    if (!Number.isFinite(income) || !Number.isFinite(householdSize)) {
      return NextResponse.json({ error: 'Invalid payload' }, { status: 400 });
    }

    const incomeBracket = incomeToBracket(income);
    const eligiblePrograms = mapProgramIdsToSlugs(eligibleProgramIds);

    await logScreening({
      zipCode: zip,
      householdSize,
      incomeBracket,
      eligiblePrograms,
    });

    return NextResponse.json({ ok: true });
  } catch (error) {
    console.error('[analytics] log error', error);
    // Do not surface details; analytics failures should be silent to users
    return NextResponse.json({ error: 'Analytics failure' }, { status: 200 });
  }
}

