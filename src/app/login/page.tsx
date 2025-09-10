'use client';

import { useEffect, useState } from 'react';
import { createBrowser } from '@/lib/supabase/client';

// Hardkodet callback for å drepe :3000-spøkelset.
const CALLBACK_URL =
  'https://friendly-space-disco-7v46jw5prxxj3w599-3000.app.github.dev/auth/callback';

export default function LoginPage() {
  const [email, setEmail] = useState('');
  const [msg, setMsg] = useState<string | null>(null);
  const [sending, setSending] = useState(false);

  // Viser feilmeldinger fra hash (f.eks. otp_expired) hvis Supabase legger det i URLen.
  useEffect(() => {
    if (typeof window !== 'undefined' && window.location.hash.includes('error=')) {
      const params = new URLSearchParams(window.location.hash.slice(1));
      const error = params.get('error_code') || params.get('error') || 'unknown_error';
      setMsg(`Login-feil: ${error}`);
      // Rens opp hash så den ikke blir liggende
      window.location.hash = '';
    }
  }, []);

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setMsg(null);
    setSending(true);
    try {
      const supabase = createBrowser();
      const { error } = await supabase.auth.signInWithOtp({
        email,
        options: {
          // Tving riktig redirect, ingen env, ingen portkaos.
          emailRedirectTo: CALLBACK_URL,
        },
      });
      setMsg(error ? error.message : 'Sjekk e-posten din for magic link.');
    } catch (err: any) {
      setMsg(err?.message || 'Noe gikk galt ved utsending av magic link.');
    } finally {
      setSending(false);
    }
  }

  return (
    <main className="min-h-screen grid place-items-center p-6">
      <form onSubmit={onSubmit} className="w-full max-w-sm space-y-4">
        <h1 className="text-2xl font-semibold">Logg inn</h1>

        <input
          type="email"
          required
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="din@epost.no"
          className="w-full border rounded p-2"
          autoComplete="email"
        />

        <button
          type="submit"
          disabled={sending}
          className="w-full rounded p-2 border disabled:opacity-60"
        >
          {sending ? 'Sender…' : 'Send magic link'}
        </button>

        {msg && <p className="text-sm">{msg}</p>}
      </form>
    </main>
  );
}
