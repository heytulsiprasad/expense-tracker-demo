"use client"

import * as React from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import {
  ChartConfig,
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
} from "@/components/ui/chart"
import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  CartesianGrid,
  Line,
  LineChart,
  ResponsiveContainer,
  XAxis,
  YAxis,
  Tooltip,
  Legend,
  PieChart,
  Pie,
  Cell,
} from "recharts"
import { TrendingUp, TrendingDown, Calendar, Download, Filter } from "lucide-react"
import { cn } from "@/lib/utils"

const monthlyData = [
  { month: "Jan", income: 25000, expenses: 18000, savings: 7000 },
  { month: "Feb", income: 28000, expenses: 19500, savings: 8500 },
  { month: "Mar", income: 25000, expenses: 17000, savings: 8000 },
  { month: "Apr", income: 30000, expenses: 21000, savings: 9000 },
  { month: "May", income: 25000, expenses: 16000, savings: 9000 },
  { month: "Jun", income: 32000, expenses: 22000, savings: 10000 },
]

const categoryData = [
  { name: "Food & Dining", value: 4500, color: "#8b5cf6" },
  { name: "Transportation", value: 3200, color: "#3b82f6" },
  { name: "Shopping", value: 2800, color: "#06b6d4" },
  { name: "Entertainment", value: 2100, color: "#10b981" },
  { name: "Utilities", value: 1900, color: "#f59e0b" },
  { name: "Healthcare", value: 1500, color: "#ef4444" },
  { name: "Others", value: 2000, color: "#6b7280" },
]

const weeklyData = [
  { day: "Mon", amount: 450 },
  { day: "Tue", amount: 380 },
  { day: "Wed", amount: 520 },
  { day: "Thu", amount: 280 },
  { day: "Fri", amount: 690 },
  { day: "Sat", amount: 820 },
  { day: "Sun", amount: 350 },
]

interface SpendingChartProps {
  className?: string
}

export function SpendingChart({ className }: SpendingChartProps) {
  const [timeRange, setTimeRange] = React.useState("month")
  const [chartType, setChartType] = React.useState("overview")

  const totalExpenses = categoryData.reduce((sum, cat) => sum + cat.value, 0)
  const averageDaily = Math.round(totalExpenses / 30)
  const trend = 12.5

  return (
    <div className={cn("grid gap-6", className)}>
      {/* Main Chart Card */}
      <Card className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-purple-500/5 via-blue-500/5 to-cyan-500/5" />

        <CardHeader className="relative z-10">
          <div className="flex items-center justify-between">
            <div>
              <CardTitle className="text-xl font-semibold">Financial Overview</CardTitle>
              <CardDescription className="mt-1">
                Track your income, expenses, and savings trends
              </CardDescription>
            </div>
            <div className="flex items-center gap-2">
              <Select value={timeRange} onValueChange={setTimeRange}>
                <SelectTrigger className="w-32">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="week">This Week</SelectItem>
                  <SelectItem value="month">This Month</SelectItem>
                  <SelectItem value="quarter">This Quarter</SelectItem>
                  <SelectItem value="year">This Year</SelectItem>
                </SelectContent>
              </Select>
              <Button size="icon" variant="outline">
                <Download className="h-4 w-4" />
              </Button>
            </div>
          </div>
        </CardHeader>

        <CardContent className="relative z-10">
          <Tabs value={chartType} onValueChange={setChartType}>
            <TabsList className="grid w-full grid-cols-3 mb-6">
              <TabsTrigger value="overview">Overview</TabsTrigger>
              <TabsTrigger value="categories">Categories</TabsTrigger>
              <TabsTrigger value="trends">Trends</TabsTrigger>
            </TabsList>

            <TabsContent value="overview" className="space-y-4">
              <div className="grid grid-cols-3 gap-4 mb-6">
                <div className="space-y-1">
                  <p className="text-sm text-muted-foreground">Average Daily</p>
                  <p className="text-2xl font-bold">₹{averageDaily.toLocaleString()}</p>
                  <div className="flex items-center gap-1">
                    <TrendingUp className="h-3 w-3 text-green-500" />
                    <span className="text-xs text-green-600">+{trend}%</span>
                  </div>
                </div>
                <div className="space-y-1">
                  <p className="text-sm text-muted-foreground">This Month</p>
                  <p className="text-2xl font-bold">₹{totalExpenses.toLocaleString()}</p>
                  <Badge variant="outline" className="text-xs">On track</Badge>
                </div>
                <div className="space-y-1">
                  <p className="text-sm text-muted-foreground">Saved</p>
                  <p className="text-2xl font-bold">₹10,000</p>
                  <div className="flex items-center gap-1">
                    <span className="text-xs text-muted-foreground">40% of income</span>
                  </div>
                </div>
              </div>

              <ChartContainer
                config={{
                  income: {
                    label: "Income",
                    color: "hsl(var(--chart-1))",
                  },
                  expenses: {
                    label: "Expenses",
                    color: "hsl(var(--chart-2))",
                  },
                  savings: {
                    label: "Savings",
                    color: "hsl(var(--chart-3))",
                  },
                }}
                className="h-[350px]"
              >
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={monthlyData}>
                    <defs>
                      <linearGradient id="colorIncome" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#10b981" stopOpacity={0.3} />
                        <stop offset="95%" stopColor="#10b981" stopOpacity={0} />
                      </linearGradient>
                      <linearGradient id="colorExpenses" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#ef4444" stopOpacity={0.3} />
                        <stop offset="95%" stopColor="#ef4444" stopOpacity={0} />
                      </linearGradient>
                      <linearGradient id="colorSavings" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.3} />
                        <stop offset="95%" stopColor="#3b82f6" stopOpacity={0} />
                      </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" className="stroke-muted" />
                    <XAxis dataKey="month" className="text-xs" />
                    <YAxis className="text-xs" />
                    <ChartTooltip content={<ChartTooltipContent />} />
                    <Area
                      type="monotone"
                      dataKey="income"
                      stroke="#10b981"
                      fillOpacity={1}
                      fill="url(#colorIncome)"
                      strokeWidth={2}
                    />
                    <Area
                      type="monotone"
                      dataKey="expenses"
                      stroke="#ef4444"
                      fillOpacity={1}
                      fill="url(#colorExpenses)"
                      strokeWidth={2}
                    />
                    <Area
                      type="monotone"
                      dataKey="savings"
                      stroke="#3b82f6"
                      fillOpacity={1}
                      fill="url(#colorSavings)"
                      strokeWidth={2}
                    />
                  </AreaChart>
                </ResponsiveContainer>
              </ChartContainer>
            </TabsContent>

            <TabsContent value="categories" className="space-y-4">
              <div className="grid grid-cols-2 gap-6">
                <ChartContainer
                  config={{
                    value: {
                      label: "Spending",
                      color: "hsl(var(--chart-1))",
                    },
                  }}
                  className="h-[300px]"
                >
                  <ResponsiveContainer width="100%" height="100%">
                    <PieChart>
                      <Pie
                        data={categoryData}
                        cx="50%"
                        cy="50%"
                        labelLine={false}
                        label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                        outerRadius={80}
                        fill="#8884d8"
                        dataKey="value"
                      >
                        {categoryData.map((entry, index) => (
                          <Cell key={`cell-${index}`} fill={entry.color} />
                        ))}
                      </Pie>
                      <Tooltip />
                    </PieChart>
                  </ResponsiveContainer>
                </ChartContainer>

                <div className="space-y-3">
                  <h4 className="font-semibold text-sm">Category Breakdown</h4>
                  {categoryData.map((category) => (
                    <div key={category.name} className="flex items-center justify-between p-2 rounded-lg hover:bg-muted/50 transition-colors">
                      <div className="flex items-center gap-2">
                        <div
                          className="h-3 w-3 rounded-full"
                          style={{ backgroundColor: category.color }}
                        />
                        <span className="text-sm">{category.name}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <span className="text-sm font-semibold">₹{category.value.toLocaleString()}</span>
                        <Badge variant="outline" className="text-xs">
                          {Math.round((category.value / totalExpenses) * 100)}%
                        </Badge>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </TabsContent>

            <TabsContent value="trends" className="space-y-4">
              <div className="mb-4">
                <p className="text-sm text-muted-foreground">Weekly spending pattern</p>
              </div>
              <ChartContainer
                config={{
                  amount: {
                    label: "Amount",
                    color: "hsl(var(--chart-1))",
                  },
                }}
                className="h-[300px]"
              >
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={weeklyData}>
                    <defs>
                      <linearGradient id="barGradient" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0%" stopColor="#8b5cf6" stopOpacity={1} />
                        <stop offset="100%" stopColor="#3b82f6" stopOpacity={1} />
                      </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" className="stroke-muted" />
                    <XAxis dataKey="day" className="text-xs" />
                    <YAxis className="text-xs" />
                    <ChartTooltip content={<ChartTooltipContent />} />
                    <Bar dataKey="amount" fill="url(#barGradient)" radius={[8, 8, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </ChartContainer>

              <div className="grid grid-cols-2 gap-4 pt-4">
                <Card>
                  <CardContent className="p-4">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-sm text-muted-foreground">Highest Day</p>
                        <p className="text-xl font-bold">Saturday</p>
                        <p className="text-sm text-muted-foreground">₹820 spent</p>
                      </div>
                      <TrendingUp className="h-8 w-8 text-red-500/20" />
                    </div>
                  </CardContent>
                </Card>
                <Card>
                  <CardContent className="p-4">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-sm text-muted-foreground">Lowest Day</p>
                        <p className="text-xl font-bold">Thursday</p>
                        <p className="text-sm text-muted-foreground">₹280 spent</p>
                      </div>
                      <TrendingDown className="h-8 w-8 text-green-500/20" />
                    </div>
                  </CardContent>
                </Card>
              </div>
            </TabsContent>
          </Tabs>
        </CardContent>
      </Card>
    </div>
  )
}