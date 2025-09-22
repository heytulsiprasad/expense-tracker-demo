"use client";

import { useEffect, useState } from "react";
import { getBrowserSupabase } from "@/lib/supabaseClient";
import { useRouter } from "next/navigation";

export default function DashboardPage() {
  const router = useRouter();
  const [loading, setLoading] = useState(true);
  const [email, setEmail] = useState<string | null>(null);
  const supabase = getBrowserSupabase();

  useEffect(() => {
    let mounted = true;
    (async () => {
      if (!supabase) {
        router.replace("/");
        return;
      }
      const { data } = await supabase.auth.getUser();
      if (!mounted) return;
      if (!data.user) {
        router.replace("/");
        return;
      }
      setEmail(data.user.email ?? null);
      setLoading(false);
    })();
    return () => {
      mounted = false;
    };
  }, [router]);

  async function signOut() {
    if (!supabase) return;
    await supabase.auth.signOut();
    router.replace("/");
  }

  if (loading) {
    return (
      <div className="min-h-screen p-6">
        <div className="max-w-4xl mx-auto">
          <div className="h-6 w-40 bg-gray-200 rounded animate-pulse mb-6" />
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="h-24 bg-gray-200 rounded animate-pulse" />
            <div className="h-24 bg-gray-200 rounded animate-pulse" />
            <div className="h-24 bg-gray-200 rounded animate-pulse" />
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen p-6">
      <div className="max-w-4xl mx-auto">
        <header className="flex items-center justify-between mb-6">
          <h1 className="text-2xl font-semibold">Dashboard</h1>
          <div className="flex items-center gap-3">
            <span className="text-sm text-gray-600">{email}</span>
            <button
              onClick={signOut}
              className="text-sm bg-black text-white rounded px-3 py-1.5"
            >
              Sign out
            </button>
          </div>
        </header>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
          <div className="border rounded p-4">
            <p className="text-sm text-gray-500">This month spend</p>
            <p className="text-2xl font-semibold">₹0.00</p>
          </div>
          <div className="border rounded p-4">
            <p className="text-sm text-gray-500">Budget</p>
            <p className="text-2xl font-semibold">₹0.00</p>
          </div>
          <div className="border rounded p-4">
            <p className="text-sm text-gray-500">Latest transactions</p>
            <p className="text-xs text-gray-400">None yet</p>
          </div>
        </div>

        <p className="text-sm text-gray-500">
          Phase 1 placeholder UI. Data wiring comes in Phase 2–3.
        </p>
      </div>
    </div>
  );
}
