"use client"

import * as React from "react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { useAuth } from "@/components/auth-provider"
import { useProject } from "@/contexts/ProjectContext"
import {
  BarChart3,
  CreditCard,
  DollarSign,
  Home,
  PieChart,
  Settings,
  TrendingUp,
  Wallet,
  Receipt,
  Target,
  ChevronLeft,
  ChevronRight,
  Plus,
  ArrowUpRight,
  ArrowDownRight,
  Sparkles,
  FileText,
} from "lucide-react"

import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import { Separator } from "@/components/ui/separator"
import { Badge } from "@/components/ui/badge"
import { ScrollArea } from "@/components/ui/scroll-area"
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip"

interface SidebarProps {
  isCollapsed: boolean
  onToggle: () => void
}

const navigation = [
  {
    name: "Dashboard",
    href: "/",
    icon: Home,
    badge: null,
    color: "from-blue-500 to-cyan-500",
  },
  {
    name: "Transactions",
    href: "/transactions",
    icon: Receipt,
    badge: "New",
    color: "from-purple-500 to-pink-500",
  },
  {
    name: "Budgets",
    href: "/budgets",
    icon: Target,
    badge: "3",
    color: "from-orange-500 to-red-500",
  },
  {
    name: "Analytics",
    href: "/analytics",
    icon: BarChart3,
    badge: null,
    color: "from-green-500 to-teal-500",
  },
  {
    name: "Categories",
    href: "/categories",
    icon: PieChart,
    badge: null,
    color: "from-indigo-500 to-purple-500",
  },
  {
    name: "Wallets",
    href: "/wallets",
    icon: Wallet,
    badge: null,
    color: "from-yellow-500 to-orange-500",
  },
  {
    name: "Reports",
    href: "/reports",
    icon: FileText,
    badge: null,
    color: "from-gray-500 to-slate-500",
  },
]

const secondaryNavigation = [
  {
    name: "Settings",
    href: "/settings",
    icon: Settings,
  },
]

export function Sidebar({ isCollapsed, onToggle }: SidebarProps) {
  const pathname = usePathname()
  const { user } = useAuth()
  const { projectName } = useProject()

  const QuickStats = () => (
    <div className="p-4 space-y-4">
      <div className="space-y-3">
        <div className="flex items-center justify-between p-3 rounded-xl bg-gradient-to-r from-green-500/10 to-green-600/10 border border-green-500/20 backdrop-blur">
          <div className="flex items-center gap-2">
            <div className="p-1.5 rounded-lg bg-green-500/20">
              <ArrowUpRight className="h-3 w-3 text-green-600 dark:text-green-400" />
            </div>
            <span className="text-xs font-medium">Income</span>
          </div>
          <span className="text-sm font-bold text-green-600 dark:text-green-400">+₹25k</span>
        </div>

        <div className="flex items-center justify-between p-3 rounded-xl bg-gradient-to-r from-red-500/10 to-red-600/10 border border-red-500/20 backdrop-blur">
          <div className="flex items-center gap-2">
            <div className="p-1.5 rounded-lg bg-red-500/20">
              <ArrowDownRight className="h-3 w-3 text-red-600 dark:text-red-400" />
            </div>
            <span className="text-xs font-medium">Expenses</span>
          </div>
          <span className="text-sm font-bold text-red-600 dark:text-red-400">-₹18k</span>
        </div>
      </div>

      <Button className="w-full bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700 text-white shadow-lg shadow-purple-500/25">
        <Plus className="h-4 w-4 mr-2" />
        Quick Add
      </Button>
    </div>
  )

  return (
    <TooltipProvider>
      <div
        className={cn(
          "flex h-full flex-col border-r bg-gradient-to-b from-background via-background/95 to-background/90 backdrop-blur-xl transition-all duration-300 relative",
          isCollapsed ? "w-20" : "w-72",
          "shadow-xl shadow-black/5"
        )}
      >
        {/* Decorative gradient orb */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-96 h-96 bg-gradient-to-r from-purple-500/20 via-blue-500/20 to-cyan-500/20 rounded-full blur-3xl pointer-events-none" />

        {/* Header */}
        <div className="flex h-20 items-center justify-between px-4 border-b backdrop-blur-sm bg-background/50 relative z-10">
          {!isCollapsed && (
            <div className="flex items-center gap-3">
              <div className="relative">
                <div className="h-10 w-10 rounded-2xl bg-gradient-to-br from-purple-600 via-blue-600 to-cyan-600 flex items-center justify-center shadow-lg shadow-purple-500/30 animate-pulse">
                  <DollarSign className="h-5 w-5 text-white" />
                </div>
                <div className="absolute -top-1 -right-1 h-3 w-3 bg-green-500 rounded-full border-2 border-background animate-pulse" />
              </div>
              <div>
                <h1 className="font-bold text-lg bg-gradient-to-r from-purple-600 to-blue-600 bg-clip-text text-transparent">
                  {projectName}
                </h1>
                <p className="text-xs text-muted-foreground">Premium Edition</p>
              </div>
            </div>
          )}
          {isCollapsed && (
            <div className="mx-auto">
              <div className="h-10 w-10 rounded-2xl bg-gradient-to-br from-purple-600 via-blue-600 to-cyan-600 flex items-center justify-center shadow-lg shadow-purple-500/30">
                <DollarSign className="h-5 w-5 text-white" />
              </div>
            </div>
          )}
          <Button
            variant="ghost"
            size="icon"
            onClick={onToggle}
            className="h-9 w-9 hover:bg-primary/10 transition-colors"
          >
            {isCollapsed ? (
              <ChevronRight className="h-4 w-4" />
            ) : (
              <ChevronLeft className="h-4 w-4" />
            )}
          </Button>
        </div>

        {/* Quick Stats - Only show when expanded */}
        {!isCollapsed && <QuickStats />}

        {/* Navigation */}
        <ScrollArea className="flex-1 px-3 py-4">
          <nav className="space-y-2">
            {navigation.map((item) => {
              const isActive = pathname === item.href
              const Icon = item.icon

              const navItem = (
                <Link
                  key={item.name}
                  href={item.href}
                  className={cn(
                    "group flex items-center gap-3 rounded-xl px-3 py-3 text-sm font-medium transition-all duration-200 relative overflow-hidden",
                    isActive
                      ? "bg-gradient-to-r from-primary/20 to-primary/10 text-primary shadow-lg shadow-primary/20 border border-primary/20"
                      : "hover:bg-accent/80 text-muted-foreground hover:text-foreground",
                    isCollapsed && "justify-center px-2"
                  )}
                >
                  {isActive && (
                    <div className="absolute inset-0 bg-gradient-to-r from-primary/10 to-transparent animate-pulse" />
                  )}

                  <div className={cn(
                    "relative flex items-center justify-center",
                    isActive && "animate-pulse"
                  )}>
                    <div className={cn(
                      "absolute inset-0 rounded-lg bg-gradient-to-r opacity-20 blur-sm transition-opacity",
                      item.color,
                      isActive ? "opacity-100" : "opacity-0 group-hover:opacity-50"
                    )} />
                    <Icon className="h-5 w-5 relative z-10" />
                  </div>

                  {!isCollapsed && (
                    <>
                      <span className="flex-1 relative z-10">{item.name}</span>
                      {item.badge && (
                        <Badge
                          variant={item.badge === "New" ? "default" : "secondary"}
                          className={cn(
                            "ml-auto relative z-10",
                            item.badge === "New" && "bg-gradient-to-r from-purple-600 to-blue-600 text-white border-0 animate-pulse"
                          )}
                        >
                          {item.badge}
                        </Badge>
                      )}
                    </>
                  )}
                </Link>
              )

              if (isCollapsed) {
                return (
                  <Tooltip key={item.name}>
                    <TooltipTrigger asChild>{navItem}</TooltipTrigger>
                    <TooltipContent side="right" className="flex items-center gap-2">
                      {item.name}
                      {item.badge && (
                        <Badge variant="secondary" className="ml-auto">
                          {item.badge}
                        </Badge>
                      )}
                    </TooltipContent>
                  </Tooltip>
                )
              }

              return navItem
            })}
          </nav>
        </ScrollArea>

        <Separator className="mx-3" />

        {/* Secondary Navigation */}
        <nav className="px-3 py-3 space-y-2">
          {secondaryNavigation.map((item) => {
            const isActive = pathname === item.href
            const Icon = item.icon

            const navItem = (
              <Link
                key={item.name}
                href={item.href}
                className={cn(
                  "flex items-center gap-3 rounded-xl px-3 py-3 text-sm font-medium transition-all duration-200",
                  isActive
                    ? "bg-gradient-to-r from-primary/20 to-primary/10 text-primary"
                    : "hover:bg-accent/80 text-muted-foreground hover:text-foreground",
                  isCollapsed && "justify-center px-2"
                )}
              >
                <Icon className="h-5 w-5" />
                {!isCollapsed && <span className="flex-1">{item.name}</span>}
              </Link>
            )

            if (isCollapsed) {
              return (
                <Tooltip key={item.name}>
                  <TooltipTrigger asChild>{navItem}</TooltipTrigger>
                  <TooltipContent side="right">{item.name}</TooltipContent>
                </Tooltip>
              )
            }

            return navItem
          })}
        </nav>

        {/* Bottom section with user info */}
        {!isCollapsed && (
          <div className="p-4 border-t bg-gradient-to-t from-background to-transparent">
            <div className="flex items-center gap-3 p-3 rounded-xl bg-gradient-to-r from-primary/5 to-primary/10 border border-primary/10 backdrop-blur">
              <div className="relative">
                <div className="h-10 w-10 rounded-xl bg-gradient-to-br from-purple-600 via-pink-600 to-orange-600 flex items-center justify-center shadow-lg">
                  <span className="text-sm font-bold text-white">
                    {user?.email ? user.email.substring(0, 2).toUpperCase() : "U"}
                  </span>
                </div>
                <div className="absolute -bottom-1 -right-1 h-4 w-4 bg-green-500 rounded-full border-2 border-background flex items-center justify-center">
                  <Sparkles className="h-2 w-2 text-white" />
                </div>
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-semibold truncate">
                  {user?.user_metadata?.full_name || user?.email?.split('@')[0] || 'User'}
                </p>
                <p className="text-xs text-muted-foreground truncate flex items-center gap-1">
                  <span className="inline-block h-2 w-2 rounded-full bg-green-500 animate-pulse" />
                  {user?.email || 'Premium Member'}
                </p>
              </div>
            </div>
          </div>
        )}
      </div>
    </TooltipProvider>
  )
}