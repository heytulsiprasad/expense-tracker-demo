"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { getBrowserSupabase } from "@/lib/supabaseClient";

export default function SettingsPage() {
  const router = useRouter();
  const supabase = getBrowserSupabase();
  useEffect(() => {
    (async () => {
      if (!supabase) {
        router.replace("/");
        return;
      }
      const { data } = await supabase.auth.getUser();
      if (!data.user) router.replace("/");
    })();
  }, [router, supabase]);

  return (
    <div className="min-h-screen p-6">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-2xl font-semibold mb-4">Settings</h1>
        <p className="text-sm text-gray-500">Stub page (Phase 1).</p>
      </div>
    </div>
  );
}
