"use client";

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useEffect, useState } from "react";
import { getBrowserSupabase } from "@/lib/supabaseClient";

function firstOfMonth(d = new Date()) {
  return new Date(d.getFullYear(), d.getMonth(), 1);
}

export default function BudgetsPage() {
  const supabase = getBrowserSupabase();
  const [userId, setUserId] = useState<string | null>(null);
  const [month, setMonth] = useState(() => firstOfMonth().toISOString().slice(0, 10));
  const [amount, setAmount] = useState<string>("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [message, setMessage] = useState<string | null>(null);

  useEffect(() => {
    (async () => {
      if (!supabase) return setLoading(false);
      const { data } = await supabase.auth.getUser();
      if (!data.user) {
        setLoading(false);
        return;
      }
      setUserId(data.user.id);
      const { data: row } = await supabase
        .from("budgets")
        .select("amount")
        .eq("month", month)
        .maybeSingle();
      setAmount(row?.amount != null ? String(row.amount) : "");
      setLoading(false);
    })();
  }, [supabase, month]);

  async function saveBudget(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    setMessage(null);
    if (!supabase || !userId) return;
    const amt = Number(amount);
    if (!isFinite(amt) || amt <= 0) {
      setError("Enter a valid amount > 0");
      return;
    }
    const payload = { user_id: userId, month, amount: amt };
    const { error: upsertErr } = await supabase.from("budgets").upsert(payload, { onConflict: "user_id,month" });
    if (upsertErr) return setError(upsertErr.message);
    setMessage("Budget saved for the month");
  }

  function resetForm() {
    setAmount("");
    setMessage(null);
    setError(null);
  }

  if (!supabase) {
    return (
      <div className="text-sm text-amber-600">
        Supabase not configured. Set NEXT_PUBLIC_SUPABASE_URL and NEXT_PUBLIC_SUPABASE_ANON_KEY in .env.local
      </div>
    );
  }

  return (
    <div className="grid gap-6 max-w-3xl">
      <Card>
        <CardHeader>
          <CardTitle>Monthly Budget</CardTitle>
          <CardDescription>Set or update your budget for the selected month</CardDescription>
        </CardHeader>
        <CardContent>
          <form className="grid sm:grid-cols-2 gap-4" onSubmit={saveBudget}>
            <div className="grid gap-2">
              <Label htmlFor="month">Month</Label>
              <Input id="month" type="date" value={month} onChange={(e) => setMonth(e.target.value)} />
            </div>
            <div className="grid gap-2">
              <Label htmlFor="amount">Amount</Label>
              <Input id="amount" inputMode="decimal" placeholder="50000" value={amount} onChange={(e) => setAmount(e.target.value)} />
            </div>
            <div className="sm:col-span-2 flex gap-2">
              <Button disabled={loading}>Save</Button>
              <Button type="button" variant="outline" onClick={resetForm}>Reset</Button>
            </div>
          </form>
          {message && <p className="text-green-600 text-sm mt-3">{message}</p>}
          {error && <p className="text-red-600 text-sm mt-3">{error}</p>}
        </CardContent>
      </Card>
    </div>
  );
}
