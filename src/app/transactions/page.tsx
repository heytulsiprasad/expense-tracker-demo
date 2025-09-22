"use client";

import { useEffect, useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { getBrowserSupabase } from "@/lib/supabaseClient";

type Category = {
  id: string;
  name: string;
  emoji: string | null;
  is_default: boolean | null;
};

type Tx = {
  id: string;
  user_id: string;
  category_id: string | null;
  amount: number;
  currency: string | null;
  note: string | null;
  txn_date: string;
  merchant: string | null;
  created_at: string;
};

export default function TransactionsPage() {
  const router = useRouter();
  const supabase = getBrowserSupabase();

  const [userId, setUserId] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);
  const [cats, setCats] = useState<Category[]>([]);
  const [txs, setTxs] = useState<Tx[]>([]);
  const [error, setError] = useState<string | null>(null);

  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [form, setForm] = useState({
    txn_date: new Date().toISOString().slice(0, 10),
    merchant: "",
    category_id: "",
    amount: "",
    note: "",
  });

  useEffect(() => {
    (async () => {
      if (!supabase) {
        router.replace("/");
        return;
      }
      const { data } = await supabase.auth.getUser();
      if (!data.user) {
        router.replace("/");
        return;
      }
      setUserId(data.user.id);
      await refreshData();
    })().catch((e) => setError(e?.message ?? "Failed to init"));
  }, [router, supabase]);

  async function refreshData() {
    if (!supabase) return;
    setLoading(true);
    setError(null);
    const [{ data: catRows, error: catErr }, { data: txRows, error: txErr }] = await Promise.all([
      supabase.from("categories").select("id,name,emoji,is_default").order("name"),
      supabase
        .from("transactions")
        .select(
          "id,user_id,category_id,amount,currency,note,txn_date,merchant,created_at"
        )
        .order("txn_date", { ascending: false })
        .limit(200),
    ]);
    if (catErr) setError(catErr.message);
    if (txErr) setError(txErr.message);
    setCats(catRows ?? []);
    setTxs(txRows ?? []);
    setLoading(false);
  }

  const catMap = useMemo(() => {
    const m = new Map<string, Category>();
    for (const c of cats) m.set(c.id, c);
    return m;
  }, [cats]);

  async function seedDefaults() {
    if (!supabase || !userId) return;
    setError(null);
    const rows = [
      { user_id: userId, name: "Food", emoji: "🍲", is_default: true },
      { user_id: userId, name: "Transport", emoji: "🛵", is_default: true },
      { user_id: userId, name: "Bills", emoji: "💡", is_default: true },
      { user_id: userId, name: "Fun", emoji: "🎉", is_default: true },
      { user_id: userId, name: "Shopping", emoji: "🛍️", is_default: true },
      { user_id: userId, name: "Other", emoji: "📦", is_default: true },
    ];
    const { error: e } = await supabase.from("categories").insert(rows);
    if (e && !e.message.includes("duplicate key")) {
      setError(e.message);
      return;
    }
    await refreshData();
  }

  function openAdd() {
    setEditingId(null);
    setForm({ txn_date: new Date().toISOString().slice(0, 10), merchant: "", category_id: cats[0]?.id ?? "", amount: "", note: "" });
    setShowForm(true);
  }

  function openEdit(id: string) {
    const tx = txs.find((t) => t.id === id);
    if (!tx) return;
    setEditingId(id);
    setForm({
      txn_date: tx.txn_date ?? new Date().toISOString().slice(0, 10),
      merchant: tx.merchant ?? "",
      category_id: tx.category_id ?? "",
      amount: String(tx.amount ?? ""),
      note: tx.note ?? "",
    });
    setShowForm(true);
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!supabase || !userId) return;
    setError(null);
    const payload = {
      user_id: userId,
      txn_date: form.txn_date,
      merchant: form.merchant || null,
      category_id: form.category_id || null,
      amount: Number(form.amount),
      note: form.note || null,
    } as const;
    if (editingId) {
      const { error: e } = await supabase
        .from("transactions")
        .update(payload)
        .eq("id", editingId);
      if (e) return setError(e.message);
    } else {
      const { error: e } = await supabase.from("transactions").insert(payload);
      if (e) return setError(e.message);
    }
    setShowForm(false);
    await refreshData();
  }

  async function handleDelete(id: string) {
    if (!supabase) return;
    const { error: e } = await supabase.from("transactions").delete().eq("id", id);
    if (e) return setError(e.message);
    await refreshData();
  }

  if (!supabase) {
    return (
      <div className="min-h-screen p-6">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-2xl font-semibold mb-4">Transactions</h1>
          <p className="text-sm text-amber-600">
            Supabase not configured. Set NEXT_PUBLIC_SUPABASE_URL and NEXT_PUBLIC_SUPABASE_ANON_KEY in .env.local
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen p-6">
      <div className="max-w-5xl mx-auto">
        <div className="flex items-center justify-between mb-4">
          <h1 className="text-2xl font-semibold">Transactions</h1>
          <div className="flex gap-2">
            <button
              onClick={openAdd}
              className="bg-black text-white rounded px-3 py-1.5 text-sm"
            >
              Add transaction
            </button>
            {cats.length === 0 && (
              <button
                onClick={seedDefaults}
                className="border rounded px-3 py-1.5 text-sm"
              >
                Seed default categories
              </button>
            )}
          </div>
        </div>

        {error && (
          <p className="text-sm text-red-600 mb-3">{error}</p>
        )}

        {loading ? (
          <div className="grid gap-2">
            <div className="h-10 bg-gray-200 rounded animate-pulse" />
            <div className="h-10 bg-gray-200 rounded animate-pulse" />
            <div className="h-10 bg-gray-200 rounded animate-pulse" />
          </div>
        ) : (
          <div className="overflow-x-auto border rounded">
            <table className="w-full text-sm">
              <thead className="bg-gray-50 text-gray-600">
                <tr>
                  <th className="text-left p-2">Date</th>
                  <th className="text-left p-2">Merchant</th>
                  <th className="text-left p-2">Category</th>
                  <th className="text-right p-2">Amount</th>
                  <th className="p-2 w-[140px]"></th>
                </tr>
              </thead>
              <tbody>
                {txs.map((t) => {
                  const c = t.category_id ? catMap.get(t.category_id) : undefined;
                  return (
                    <tr key={t.id} className="border-t">
                      <td className="p-2 whitespace-nowrap">{t.txn_date}</td>
                      <td className="p-2">{t.merchant ?? "—"}</td>
                      <td className="p-2">
                        {c ? (
                          <span>
                            <span className="mr-1">{c.emoji ?? ""}</span>
                            {c.name}
                          </span>
                        ) : (
                          <span className="text-gray-400">Uncategorized</span>
                        )}
                      </td>
                      <td className="p-2 text-right">₹{Number(t.amount).toFixed(2)}</td>
                      <td className="p-2 text-right">
                        <button
                          onClick={() => openEdit(t.id)}
                          className="text-xs border rounded px-2 py-1 mr-2"
                        >
                          Edit
                        </button>
                        <button
                          onClick={() => handleDelete(t.id)}
                          className="text-xs border rounded px-2 py-1"
                        >
                          Delete
                        </button>
                      </td>
                    </tr>
                  );
                })}
                {txs.length === 0 && (
                  <tr>
                    <td className="p-4 text-center text-gray-500" colSpan={5}>
                      No transactions yet.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        )}

        {showForm && (
          <div className="fixed inset-0 bg-black/50 grid place-items-center p-4">
            <div className="bg-white text-black w-full max-w-md rounded p-4">
              <h2 className="text-lg font-semibold mb-3">
                {editingId ? "Edit transaction" : "Add transaction"}
              </h2>
              <form className="space-y-3" onSubmit={handleSubmit}>
                <div>
                  <label className="block text-sm mb-1">Date</label>
                  <input
                    type="date"
                    value={form.txn_date}
                    onChange={(e) => setForm({ ...form, txn_date: e.target.value })}
                    className="w-full border rounded px-3 py-2 bg-transparent"
                    required
                  />
                </div>
                <div>
                  <label className="block text-sm mb-1">Merchant</label>
                  <input
                    type="text"
                    value={form.merchant}
                    onChange={(e) => setForm({ ...form, merchant: e.target.value })}
                    className="w-full border rounded px-3 py-2 bg-transparent"
                  />
                </div>
                <div>
                  <label className="block text-sm mb-1">Category</label>
                  <select
                    value={form.category_id}
                    onChange={(e) => setForm({ ...form, category_id: e.target.value })}
                    className="w-full border rounded px-3 py-2 bg-transparent"
                  >
                    <option value="">Uncategorized</option>
                    {cats.map((c) => (
                      <option key={c.id} value={c.id}>
                        {c.emoji ?? ""} {c.name}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-sm mb-1">Amount</label>
                  <input
                    type="number"
                    step="0.01"
                    min="0.01"
                    inputMode="decimal"
                    value={form.amount}
                    onChange={(e) => setForm({ ...form, amount: e.target.value })}
                    className="w-full border rounded px-3 py-2 bg-transparent"
                    required
                  />
                </div>
                <div>
                  <label className="block text-sm mb-1">Note</label>
                  <input
                    type="text"
                    value={form.note}
                    onChange={(e) => setForm({ ...form, note: e.target.value })}
                    className="w-full border rounded px-3 py-2 bg-transparent"
                  />
                </div>
                <div className="flex justify-end gap-2 pt-2">
                  <button
                    type="button"
                    onClick={() => setShowForm(false)}
                    className="border rounded px-3 py-1.5 text-sm"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="bg-black text-white rounded px-3 py-1.5 text-sm"
                  >
                    {editingId ? "Save" : "Add"}
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
