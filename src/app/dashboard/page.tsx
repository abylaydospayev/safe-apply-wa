import { getFamiliesHelpedThisWeek } from '@/lib/db';

export const dynamic = 'force-dynamic';

export default async function DashboardPage() {
  const familiesHelped = await getFamiliesHelpedThisWeek();

  return (
    <main className="min-h-screen bg-gray-50 py-10 px-4">
      <div className="max-w-xl mx-auto">
        <h1 className="text-3xl font-extrabold text-gray-900 mb-6">Impact Dashboard</h1>

        <div className="bg-white rounded-2xl shadow-lg p-8 border border-gray-100">
          <p className="text-sm font-semibold text-gray-500 uppercase tracking-wide mb-2">
            Families Helped (Last 7 Days)
          </p>
          <p className="text-5xl font-black text-green-600">
            {familiesHelped}
            <span className="ml-3 text-lg font-semibold text-gray-500">families</span>
          </p>
          <p className="mt-4 text-sm text-gray-600">
            This counts households who were likely eligible for at least one benefit program, based on anonymous
            check results.
          </p>
        </div>

        <p className="mt-6 text-xs text-gray-400">
          Data is anonymous. Only income, household size, eligibility flag, ZIP (optional), and timestamp are stored.
        </p>
      </div>
    </main>
  );
}


