"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { getBrowserSupabase } from "@/lib/supabaseClient";
import AuthForm from "@/components/AuthForm";

export default function Home() {
  const router = useRouter();
  const [checking, setChecking] = useState(true);
  const supabase = getBrowserSupabase();

  useEffect(() => {
    let mounted = true;
    (async () => {
      if (!supabase) {
        setChecking(false);
        return;
      }
      const { data } = await supabase.auth.getSession();
      if (!mounted) return;
      if (data.session) {
        router.replace("/dashboard");
      } else {
        setChecking(false);
      }
    })();
    return () => {
      mounted = false;
    };
  }, [router]);

  if (checking) {
    return (
      <div className="min-h-screen grid place-items-center">
        <p className="text-sm text-gray-500">Checking session…</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen grid place-items-center p-6">
      <AuthForm />
    </div>
  );
}
