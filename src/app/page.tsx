import { redirect } from 'next/navigation';
import { createClient } from '@/lib/supabase/server';

export default async function Home({
  searchParams,
}: {
  searchParams?: { [key: string]: string | string[] | undefined };
}) {
  // Fallback: hvis du lander på "/" med ?code=..., send videre til callback
  const code = typeof searchParams?.code === 'string' ? searchParams.code : null;
  if (code) {
    redirect(`/auth/callback?code=${code}`);
  }

  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  return (
    <main className="p-6 space-y-2">
      <h1 className="text-2xl font-semibold">Home</h1>

      {user ? (
        <>
          <p>Innlogget som <b>{user.email}</b></p>
          <p>
            <a className="underline" href="/dashboard">Gå til dashboard</a> ·{' '}
            <a className="underline" href="/logout">Logg ut</a>
          </p>
        </>
      ) : (
        <p>
          Gå til <code>/login</code> for å logge inn.
        </p>
      )}
    </main>
  );
}
