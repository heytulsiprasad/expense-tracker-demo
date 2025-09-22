"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { MetricCardsGrid } from "@/components/metric-cards";
import { TransactionTable } from "@/components/transaction-table";
import BudgetProgress from "@/components/BudgetProgress";
import CategoryDonut, { type DonutSlice } from "@/components/charts/CategoryDonut";
import { SpendingChart } from "@/components/charts/SpendingChart";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import { ScrollArea } from "@/components/ui/scroll-area";
import { getBrowserSupabase } from "@/lib/supabaseClient";
import AuthForm from "@/components/AuthForm";
import {
  PlusCircle,
  TrendingUp,
  BarChart3,
  Calendar,
  ArrowRight,
  Sparkles,
  Wallet,
  Target,
  Receipt,
  Activity
} from "lucide-react";

type Category = { id: string; name: string; emoji: string | null };
type Tx = { id: string; amount: number; txn_date: string; category_id: string | null; merchant: string | null };

function firstOfMonth(d = new Date()) {
  return new Date(d.getFullYear(), d.getMonth(), 1);
}

export default function Home() {
  const supabase = getBrowserSupabase();
  const [userId, setUserId] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);
  const [budget, setBudget] = useState<number | null>(null);
  const [txs, setTxs] = useState<Tx[]>([]);
  const [cats, setCats] = useState<Category[]>([]);

  useEffect(() => {
    (async () => {
      if (!supabase) return setLoading(false);
      const { data } = await supabase.auth.getUser();
      const user = data.user;
      if (!user) {
        setUserId(null);
        setLoading(false);
        return;
      }
      setUserId(user.id);
      const monthStart = firstOfMonth();
      const monthStr = monthStart.toISOString().slice(0, 10);
      const monthEnd = new Date(monthStart.getFullYear(), monthStart.getMonth() + 1, 0)
        .toISOString()
        .slice(0, 10);

      const [{ data: b }, { data: txRows }, { data: catRows }] = await Promise.all([
        supabase.from("budgets").select("amount").eq("month", monthStr).maybeSingle(),
        supabase
          .from("transactions")
          .select("id,amount,txn_date,category_id,merchant")
          .gte("txn_date", monthStr)
          .lte("txn_date", monthEnd)
          .order("txn_date", { ascending: false })
          .limit(100),
        supabase.from("categories").select("id,name,emoji"),
      ]);
      setBudget((b?.amount as number) ?? null);
      setTxs(txRows ?? []);
      setCats(catRows ?? []);
      setLoading(false);
    })();
  }, [supabase]);

  const spent = useMemo(() => txs.reduce((a, t) => a + Number(t.amount || 0), 0), [txs]);
  const catMap = useMemo(() => new Map(cats.map((c) => [c.id, c])), [cats]);
  const donutSlices: DonutSlice[] = useMemo(() => {
    const sums = new Map<string, number>();
    txs.forEach((t) => {
      const key = t.category_id || "uncat";
      sums.set(key, (sums.get(key) || 0) + Number(t.amount || 0));
    });
    const palette = [
      "#8b5cf6",
      "#3b82f6",
      "#06b6d4",
      "#10b981",
      "#f59e0b",
      "#ef4444",
      "#e879f9",
    ];
    let i = 0;
    return Array.from(sums.entries()).map(([key, val]) => {
      const c = catMap.get(key as string);
      const label = c ? `${c.emoji ?? ""} ${c.name}` : "Uncategorized";
      const color = palette[i++ % palette.length];
      return { label, value: val, color };
    });
  }, [txs, catMap]);

  if (!supabase) {
    return (
      <div className="min-h-screen flex items-center justify-center p-4">
        <Card className="max-w-2xl w-full">
          <CardHeader className="text-center space-y-2">
            <div className="mx-auto h-16 w-16 rounded-2xl bg-gradient-to-br from-purple-600 via-blue-600 to-cyan-600 flex items-center justify-center shadow-xl shadow-purple-500/30">
              <Wallet className="h-8 w-8 text-white" />
            </div>
            <CardTitle className="text-3xl font-bold bg-gradient-to-r from-purple-600 to-blue-600 bg-clip-text text-transparent">
              Expense Tracker Pro
            </CardTitle>
            <CardDescription className="text-base">
              Configure NEXT_PUBLIC_SUPABASE_URL and NEXT_PUBLIC_SUPABASE_ANON_KEY to enable auth and data.
            </CardDescription>
          </CardHeader>
          <CardContent className="text-center">
            <Badge variant="secondary" className="text-sm px-3 py-1">
              <Sparkles className="h-3 w-3 mr-1" />
              Demo Mode
            </Badge>
          </CardContent>
        </Card>
      </div>
    );
  }

  if (!userId) {
    return (
      <div className="min-h-screen flex items-center justify-center p-4 bg-gradient-to-br from-purple-50 via-blue-50 to-cyan-50 dark:from-gray-900 dark:via-gray-900 dark:to-gray-900">
        <div className="absolute inset-0 bg-grid-gray-100/50 dark:bg-grid-white/5 [mask-image:radial-gradient(ellipse_at_center,white,transparent)]" />

        <div className="relative z-10 max-w-6xl w-full grid gap-8 md:grid-cols-2 items-center">
          <div className="space-y-6">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-gradient-to-r from-purple-100 to-blue-100 dark:from-purple-900/30 dark:to-blue-900/30 text-sm font-medium text-purple-700 dark:text-purple-300">
              <Sparkles className="h-3 w-3" />
              Premium Finance Tracker
            </div>

            <h1 className="text-5xl font-bold tracking-tight bg-gradient-to-r from-purple-600 via-blue-600 to-cyan-600 bg-clip-text text-transparent">
              Take Control of Your Finances
            </h1>

            <p className="text-xl text-muted-foreground">
              Track expenses, set budgets, and achieve your financial goals with our beautifully designed dashboard.
            </p>

            <div className="grid grid-cols-2 gap-4">
              {[
                { icon: BarChart3, label: "Advanced Analytics" },
                { icon: Target, label: "Budget Tracking" },
                { icon: Receipt, label: "Expense Management" },
                { icon: TrendingUp, label: "Financial Insights" },
              ].map((feature, i) => (
                <div key={i} className="flex items-center gap-2 text-sm text-muted-foreground">
                  <feature.icon className="h-4 w-4 text-primary" />
                  <span>{feature.label}</span>
                </div>
              ))}
            </div>
          </div>

          <Card className="relative overflow-hidden border-muted/50 shadow-2xl">
            <div className="absolute inset-0 bg-gradient-to-br from-purple-500/10 via-blue-500/10 to-cyan-500/10" />
            <CardHeader className="relative z-10">
              <CardTitle className="text-2xl">Welcome Back</CardTitle>
              <CardDescription>Sign in to access your dashboard</CardDescription>
            </CardHeader>
            <CardContent className="relative z-10">
              <AuthForm />
            </CardContent>
          </Card>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-8">
      {/* Welcome Section */}
      <div className="relative overflow-hidden rounded-2xl bg-gradient-to-r from-purple-600 via-blue-600 to-cyan-600 p-8 text-white">
        <div className="absolute inset-0 bg-grid-white/10 [mask-image:linear-gradient(0deg,transparent,rgba(255,255,255,0.6))]" />
        <div className="relative z-10 flex items-center justify-between">
          <div className="space-y-2">
            <h1 className="text-3xl font-bold">Welcome back, John! 👋</h1>
            <p className="text-white/80">
              Here's your financial overview for {new Date().toLocaleDateString('en-US', { month: 'long', year: 'numeric' })}
            </p>
          </div>
          <div className="flex items-center gap-3">
            <Button size="lg" variant="secondary" className="gap-2 shadow-xl">
              <PlusCircle className="h-5 w-5" />
              Quick Add
            </Button>
            <Button size="lg" variant="outline" className="gap-2 bg-white/10 border-white/20 text-white hover:bg-white/20">
              <Activity className="h-5 w-5" />
              View Insights
            </Button>
          </div>
        </div>
      </div>

      {/* Metrics Cards */}
      <MetricCardsGrid
        totalIncome={25000}
        totalExpenses={spent}
        balance={25000 - spent}
        budgetUsed={spent}
        budgetTotal={budget ?? undefined}
        savingsGoal={50000}
        currentSavings={15000}
      />

      {/* Main Content Area */}
      <div className="grid gap-8 lg:grid-cols-3">
        {/* Charts Section - Takes 2 columns */}
        <div className="lg:col-span-2 space-y-6">
          <SpendingChart />
        </div>

        {/* Side Panel */}
        <div className="space-y-6">
          {/* Quick Actions Card */}
          <Card className="relative overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-br from-purple-500/5 to-blue-500/5" />
            <CardHeader className="relative z-10">
              <CardTitle className="flex items-center gap-2">
                <Sparkles className="h-5 w-5 text-purple-500" />
                Quick Actions
              </CardTitle>
            </CardHeader>
            <CardContent className="relative z-10 grid gap-3">
              <Button variant="outline" className="justify-start gap-2 hover:bg-primary/5">
                <Receipt className="h-4 w-4" />
                Add Transaction
              </Button>
              <Button variant="outline" className="justify-start gap-2 hover:bg-primary/5">
                <Target className="h-4 w-4" />
                Set Budget
              </Button>
              <Button variant="outline" className="justify-start gap-2 hover:bg-primary/5">
                <BarChart3 className="h-4 w-4" />
                View Reports
              </Button>
              <Button variant="outline" className="justify-start gap-2 hover:bg-primary/5">
                <Wallet className="h-4 w-4" />
                Manage Wallets
              </Button>
            </CardContent>
          </Card>

          {/* Budget Overview */}
          <Card>
            <CardHeader>
              <CardTitle className="text-lg">Budget Overview</CardTitle>
              <CardDescription>
                {budget ? "Track your spending against budget" : "Set up your monthly budget"}
              </CardDescription>
            </CardHeader>
            <CardContent>
              {budget ? (
                <>
                  <BudgetProgress
                    value={spent / budget}
                    amount={spent}
                    budget={budget}
                  />
                  <div className="mt-6">
                    <CategoryDonut slices={donutSlices} />
                  </div>
                </>
              ) : (
                <div className="text-center py-6">
                  <p className="text-sm text-muted-foreground mb-4">
                    No budget set for this month
                  </p>
                  <Link href="/budgets">
                    <Button size="sm" className="gap-2">
                      <Target className="h-4 w-4" />
                      Set Budget
                    </Button>
                  </Link>
                </div>
              )}
            </CardContent>
          </Card>

          {/* Recent Activity Summary */}
          <Card>
            <CardHeader>
              <div className="flex items-center justify-between">
                <CardTitle className="text-lg">Recent Activity</CardTitle>
                <Link href="/transactions">
                  <Button variant="ghost" size="sm" className="gap-1">
                    View all
                    <ArrowRight className="h-3 w-3" />
                  </Button>
                </Link>
              </div>
            </CardHeader>
            <CardContent>
              <ScrollArea className="h-[200px]">
                <div className="space-y-3">
                  {loading ? (
                    Array.from({ length: 3 }).map((_, i) => (
                      <div key={i} className="flex items-center gap-3">
                        <Skeleton className="h-10 w-10 rounded-full" />
                        <div className="flex-1 space-y-1">
                          <Skeleton className="h-4 w-full" />
                          <Skeleton className="h-3 w-2/3" />
                        </div>
                      </div>
                    ))
                  ) : txs.length > 0 ? (
                    txs.slice(0, 5).map((tx) => {
                      const cat = tx.category_id ? catMap.get(tx.category_id) : undefined;
                      return (
                        <div
                          key={tx.id}
                          className="flex items-center justify-between p-2 rounded-lg hover:bg-muted/50 transition-colors"
                        >
                          <div className="flex items-center gap-3">
                            <div className="h-10 w-10 rounded-full bg-gradient-to-br from-purple-500/20 to-blue-500/20 flex items-center justify-center">
                              <span className="text-lg">
                                {cat?.emoji || "💰"}
                              </span>
                            </div>
                            <div>
                              <p className="text-sm font-medium">
                                {tx.merchant || cat?.name || "Transaction"}
                              </p>
                              <p className="text-xs text-muted-foreground">
                                {new Date(tx.txn_date).toLocaleDateString()}
                              </p>
                            </div>
                          </div>
                          <span className="text-sm font-semibold">
                            ₹{Number(tx.amount).toFixed(0)}
                          </span>
                        </div>
                      );
                    })
                  ) : (
                    <div className="text-center py-6">
                      <p className="text-sm text-muted-foreground">
                        No transactions yet
                      </p>
                      <Link href="/transactions">
                        <Button variant="link" size="sm" className="mt-2">
                          Add your first transaction
                        </Button>
                      </Link>
                    </div>
                  )}
                </div>
              </ScrollArea>
            </CardContent>
          </Card>
        </div>
      </div>

      {/* Transactions Table */}
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <div>
              <CardTitle>All Transactions</CardTitle>
              <CardDescription>Complete history of your financial activities</CardDescription>
            </div>
            <Link href="/transactions">
              <Button variant="outline" className="gap-2">
                <Receipt className="h-4 w-4" />
                Manage Transactions
              </Button>
            </Link>
          </div>
        </CardHeader>
        <CardContent>
          <TransactionTable
            transactions={txs}
            categories={cats}
            loading={loading}
          />
        </CardContent>
      </Card>
    </div>
  );
}