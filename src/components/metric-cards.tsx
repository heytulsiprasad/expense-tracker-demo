"use client"

import * as React from "react"
import { TrendingUp, TrendingDown, DollarSign, CreditCard, Target, PiggyBank, ArrowUpRight, ArrowDownRight, Activity, Sparkles } from "lucide-react"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { cn, formatCurrency } from "@/lib/utils"

interface MetricCardProps {
  title: string
  value: number
  currency?: string
  change?: number
  changeType?: "increase" | "decrease" | "neutral"
  icon?: React.ElementType
  description?: string
  progress?: number
  target?: number
  className?: string
  gradient?: string
  sparkle?: boolean
}

export function MetricCard({
  title,
  value,
  currency = "INR",
  change,
  changeType = "neutral",
  icon: Icon = DollarSign,
  description,
  progress,
  target,
  className,
  gradient = "from-purple-500 to-blue-500",
  sparkle = false
}: MetricCardProps) {
  const formatChange = (change: number) => {
    const sign = change > 0 ? "+" : ""
    return `${sign}${change.toFixed(1)}%`
  }

  const getTrendIcon = () => {
    if (changeType === "increase") return ArrowUpRight
    if (changeType === "decrease") return ArrowDownRight
    return Activity
  }

  const TrendIcon = getTrendIcon()

  return (
    <Card className={cn(
      "relative overflow-hidden transition-all duration-300 hover:shadow-xl hover:-translate-y-1 group border-muted/50",
      className
    )}>
      {/* Gradient Background Effect */}
      <div className={cn(
        "absolute inset-0 bg-gradient-to-br opacity-[0.03] group-hover:opacity-[0.06] transition-opacity",
        gradient
      )} />

      {/* Animated Gradient Orb */}
      <div className={cn(
        "absolute -top-24 -right-24 h-48 w-48 bg-gradient-to-br rounded-full blur-3xl opacity-20 group-hover:opacity-30 transition-opacity",
        gradient
      )} />

      <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-3 relative z-10">
        <CardTitle className="text-sm font-medium text-muted-foreground">
          {title}
        </CardTitle>
        <div className={cn(
          "relative h-10 w-10 rounded-xl bg-gradient-to-br flex items-center justify-center shadow-lg",
          gradient
        )}>
          <Icon className="h-5 w-5 text-white" />
          {sparkle && (
            <Sparkles className="absolute -top-1 -right-1 h-3 w-3 text-yellow-400 animate-pulse" />
          )}
        </div>
      </CardHeader>
      <CardContent className="relative z-10">
        <div className="space-y-3">
          <div className="flex items-baseline gap-2">
            <span className="text-3xl font-bold tracking-tight">
              {formatCurrency(value, currency)}
            </span>
            {change !== undefined && (
              <div className="flex items-center gap-1">
                <div className={cn(
                  "flex items-center gap-1 px-2 py-1 rounded-full text-xs font-medium",
                  changeType === "increase" && "bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400",
                  changeType === "decrease" && "bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400",
                  changeType === "neutral" && "bg-gray-100 text-gray-700 dark:bg-gray-800 dark:text-gray-400"
                )}>
                  <TrendIcon className="h-3 w-3" />
                  <span>{formatChange(change)}</span>
                </div>
              </div>
            )}
          </div>

          {description && (
            <p className="text-sm text-muted-foreground">{description}</p>
          )}

          {progress !== undefined && target && (
            <div className="space-y-2">
              <div className="flex justify-between text-xs">
                <span className="text-muted-foreground">Progress</span>
                <span className="font-semibold">
                  {Math.round(progress)}%
                </span>
              </div>
              <div className="relative">
                <Progress
                  value={progress}
                  className="h-2 bg-muted/50"
                />
                {progress > 80 && (
                  <div className="absolute -top-1 -right-1">
                    <span className="relative flex h-3 w-3">
                      <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-orange-400 opacity-75"></span>
                      <span className="relative inline-flex rounded-full h-3 w-3 bg-orange-500"></span>
                    </span>
                  </div>
                )}
              </div>
              <div className="flex justify-between text-xs text-muted-foreground">
                <span>{formatCurrency(value)}</span>
                <span>of {formatCurrency(target)}</span>
              </div>
            </div>
          )}

          {/* Sparkline placeholder */}
          <div className="pt-2">
            <svg className="w-full h-8" viewBox="0 0 100 20">
              <polyline
                points="0,15 10,12 20,14 30,10 40,13 50,8 60,11 70,9 80,12 90,10 100,8"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.5"
                className="text-primary/30"
              />
              <polyline
                points="0,15 10,12 20,14 30,10 40,13 50,8 60,11 70,9 80,12 90,10 100,8"
                fill="none"
                stroke="url(#gradient)"
                strokeWidth="1.5"
              />
              <defs>
                <linearGradient id="gradient" x1="0%" y1="0%" x2="100%" y2="0%">
                  <stop offset="0%" className="text-purple-500" stopColor="currentColor" />
                  <stop offset="100%" className="text-blue-500" stopColor="currentColor" />
                </linearGradient>
              </defs>
            </svg>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}

interface MetricCardsGridProps {
  totalIncome: number
  totalExpenses: number
  balance: number
  budgetUsed: number
  budgetTotal?: number
  savingsGoal?: number
  currentSavings?: number
}

export function MetricCardsGrid({
  totalIncome,
  totalExpenses,
  balance,
  budgetUsed,
  budgetTotal,
  savingsGoal,
  currentSavings
}: MetricCardsGridProps) {
  const expenseChange = -8.2
  const incomeChange = 12.5
  const balanceChange = 15.3

  const budgetProgress = budgetTotal ? (budgetUsed / budgetTotal) * 100 : 0
  const savingsProgress = savingsGoal && currentSavings ? (currentSavings / savingsGoal) * 100 : 0

  return (
    <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">
      <MetricCard
        title="Total Income"
        value={totalIncome}
        change={incomeChange}
        changeType="increase"
        icon={TrendingUp}
        description="Monthly income received"
        gradient="from-green-500 to-emerald-500"
        sparkle
      />

      <MetricCard
        title="Total Expenses"
        value={totalExpenses}
        change={expenseChange}
        changeType="decrease"
        icon={CreditCard}
        description="Monthly spending tracked"
        gradient="from-red-500 to-pink-500"
      />

      <MetricCard
        title="Current Balance"
        value={balance}
        change={balanceChange}
        changeType={balance > 0 ? "increase" : "decrease"}
        icon={DollarSign}
        description="Available balance"
        gradient="from-purple-500 to-indigo-500"
        sparkle={balance > 10000}
      />

      <MetricCard
        title="Budget Status"
        value={budgetUsed}
        progress={budgetProgress}
        target={budgetTotal}
        icon={Target}
        description="Monthly budget utilization"
        gradient={budgetProgress > 80 ? "from-orange-500 to-red-500" : "from-blue-500 to-cyan-500"}
        className={budgetProgress > 80 ? "ring-2 ring-orange-500/20" : ""}
      />

      {savingsGoal && currentSavings && (
        <div className="md:col-span-2 xl:col-span-4">
          <Card className="relative overflow-hidden bg-gradient-to-br from-purple-500/5 via-blue-500/5 to-cyan-500/5 border-primary/20">
            <div className="absolute inset-0 bg-grid-white/5 [mask-image:linear-gradient(0deg,white,rgba(255,255,255,0.6))]" />
            <CardHeader className="relative z-10">
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle className="text-lg font-semibold">Savings Goal Progress</CardTitle>
                  <p className="text-sm text-muted-foreground mt-1">Keep going! You're doing great!</p>
                </div>
                <div className="h-12 w-12 rounded-2xl bg-gradient-to-br from-yellow-500 to-orange-500 flex items-center justify-center shadow-lg shadow-yellow-500/30">
                  <PiggyBank className="h-6 w-6 text-white" />
                </div>
              </div>
            </CardHeader>
            <CardContent className="relative z-10">
              <div className="space-y-4">
                <div className="flex items-end justify-between">
                  <div>
                    <p className="text-3xl font-bold">{formatCurrency(currentSavings)}</p>
                    <p className="text-sm text-muted-foreground">saved of {formatCurrency(savingsGoal || 0)} goal</p>
                  </div>
                  <Badge className="bg-gradient-to-r from-green-500 to-emerald-500 text-white border-0">
                    {Math.round(savingsProgress)}% Complete
                  </Badge>
                </div>
                <div className="relative">
                  <Progress value={savingsProgress} className="h-3" />
                  <div className="absolute -top-2 left-[30%]">
                    <div className="relative group">
                      <div className="absolute bottom-full mb-2 left-1/2 -translate-x-1/2 px-2 py-1 bg-background border rounded-md text-xs whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity">
                        Milestone: 30%
                      </div>
                      <div className="h-7 w-0.5 bg-muted-foreground/30" />
                    </div>
                  </div>
                  <div className="absolute -top-2 left-[60%]">
                    <div className="relative group">
                      <div className="absolute bottom-full mb-2 left-1/2 -translate-x-1/2 px-2 py-1 bg-background border rounded-md text-xs whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity">
                        Milestone: 60%
                      </div>
                      <div className="h-7 w-0.5 bg-muted-foreground/30" />
                    </div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      )}
    </div>
  )
}