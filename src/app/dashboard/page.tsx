// src/app/dashboard/page.tsx
import { redirect } from 'next/navigation';
import { createClient } from '@/lib/supabase/server';

export default async function DashboardPage() {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  // Ikke innlogget? UT.
  if (!user) {
    redirect('/login');
  }

  // Innlogget – vis noe nyttig
  return (
    <main className="p-6 space-y-4">
      <h1 className="text-2xl font-semibold">Dashboard</h1>
      <p>Hei, <b>{user.email}</b>.</p>

      <section className="space-y-2">
        <h2 className="text-xl font-medium">KPI (dummy)</h2>
        <ul className="list-disc list-inside">
          <li>Total km: 0</li>
          <li>Timer: 0</li>
          <li>Økter: 0</li>
        </ul>
      </section>

      <p className="pt-2">
        <a className="underline" href="/logout">Logg ut</a>
      </p>
    </main>
  );
}
