"use client";

import { useEffect, useState } from "react";
import { getBrowserSupabase } from "@/lib/supabaseClient";
import { useRouter } from "next/navigation";

export default function AuthForm() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  const supabase = getBrowserSupabase();
  useEffect(() => {
    if (!supabase) return;
    const { data: listener } = supabase.auth.onAuthStateChange(async (event) => {
      if (event === "SIGNED_IN") {
        router.replace("/dashboard");
      }
    });
    return () => listener.subscription.unsubscribe();
  }, [router, supabase]);

  async function signInWithMagicLink(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setError(null);
    setMessage(null);
    try {
      if (!supabase) {
        setError(
          "Supabase not configured. Set NEXT_PUBLIC_SUPABASE_URL and NEXT_PUBLIC_SUPABASE_ANON_KEY."
        );
        return;
      }
      const siteUrl = typeof window !== "undefined" ? window.location.origin : undefined;
      const { error: signInError } = await supabase.auth.signInWithOtp({
        email: email.trim(),
        options: {
          emailRedirectTo: siteUrl ? `${siteUrl}/dashboard` : undefined,
        },
      });
      if (signInError) throw signInError;
      setMessage("Magic link sent! Check your email.");
    } catch (err: unknown) {
      const e = err as { message?: string } | null;
      setError(e?.message ?? 'Failed to send magic link');
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="w-full max-w-sm mx-auto">
      <h1 className="text-2xl font-semibold mb-2">Sign in</h1>
      <p className="text-sm text-gray-500 mb-6">
        Use your email to receive a magic link.
      </p>
      <form onSubmit={signInWithMagicLink} className="space-y-3">
        <input
          type="email"
          required
          placeholder="you@example.com"
          className="w-full border rounded px-3 py-2 bg-transparent"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />
        <button
          type="submit"
          disabled={loading}
          className="w-full bg-primary text-primary-foreground rounded px-3 py-2 disabled:opacity-50"
        >
          {loading ? "Sending..." : "Send magic link"}
        </button>
      </form>
      {message && <p className="text-green-600 text-sm mt-3">{message}</p>}
      {error && <p className="text-red-600 text-sm mt-3">{error}</p>}
      {(!process.env.NEXT_PUBLIC_SUPABASE_URL || !process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY) && (
        <p className="text-amber-600 text-xs mt-4">
          Missing env vars. Set NEXT_PUBLIC_SUPABASE_URL and NEXT_PUBLIC_SUPABASE_ANON_KEY in .env.local
        </p>
      )}
    </div>
  );
}
