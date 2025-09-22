"use client"

import * as React from "react"
import { usePathname } from "next/navigation"
import { Bell, Search, Plus, User, LogOut, Settings, CreditCard, Moon, Sun, Sparkles, TrendingUp, Command } from "lucide-react"

import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
  DropdownMenuGroup,
  DropdownMenuShortcut,
} from "@/components/ui/dropdown-menu"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import { ThemeToggle } from "./theme-toggle"
import {
  CommandDialog,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
  CommandSeparator,
} from "@/components/ui/command"
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb"
import { cn } from "@/lib/utils"

interface HeaderProps {
  className?: string
}

export function Header({ className }: HeaderProps) {
  const pathname = usePathname()
  const [open, setOpen] = React.useState(false)

  React.useEffect(() => {
    const down = (e: KeyboardEvent) => {
      if (e.key === "k" && (e.metaKey || e.ctrlKey)) {
        e.preventDefault()
        setOpen((open) => !open)
      }
    }
    document.addEventListener("keydown", down)
    return () => document.removeEventListener("keydown", down)
  }, [])

  const getBreadcrumbs = () => {
    const paths = pathname.split('/').filter(Boolean)
    if (paths.length === 0) return [{ label: 'Dashboard', href: '/' }]

    const breadcrumbs = [{ label: 'Home', href: '/' }]
    let currentPath = ''

    paths.forEach((path) => {
      currentPath += `/${path}`
      breadcrumbs.push({
        label: path.charAt(0).toUpperCase() + path.slice(1),
        href: currentPath,
      })
    })

    return breadcrumbs
  }

  const breadcrumbs = getBreadcrumbs()

  return (
    <>
      <header className={cn(
        "sticky top-0 z-50 w-full border-b bg-background/80 backdrop-blur-xl supports-[backdrop-filter]:bg-background/60",
        className
      )}>
        <div className="flex h-20 items-center justify-between px-6">
          {/* Left section - Breadcrumbs */}
          <div className="flex flex-col gap-2">
            <Breadcrumb>
              <BreadcrumbList>
                {breadcrumbs.map((crumb, index) => (
                  <React.Fragment key={crumb.href}>
                    {index > 0 && <BreadcrumbSeparator />}
                    <BreadcrumbItem>
                      {index === breadcrumbs.length - 1 ? (
                        <BreadcrumbPage className="font-semibold">
                          {crumb.label}
                        </BreadcrumbPage>
                      ) : (
                        <BreadcrumbLink href={crumb.href}>
                          {crumb.label}
                        </BreadcrumbLink>
                      )}
                    </BreadcrumbItem>
                  </React.Fragment>
                ))}
              </BreadcrumbList>
            </Breadcrumb>
            <p className="text-sm text-muted-foreground flex items-center gap-2">
              <TrendingUp className="h-3 w-3 text-green-500" />
              Your finances are looking great today!
            </p>
          </div>

          {/* Center section - Command Search */}
          <div className="hidden md:flex flex-1 max-w-xl mx-8">
            <Button
              variant="outline"
              className="relative h-10 w-full justify-start text-sm text-muted-foreground bg-muted/30 hover:bg-muted/50 border-muted-foreground/20"
              onClick={() => setOpen(true)}
            >
              <Search className="mr-2 h-4 w-4 shrink-0 opacity-50" />
              <span className="hidden lg:inline-flex">Search transactions, categories, budgets...</span>
              <span className="inline-flex lg:hidden">Search...</span>
              <kbd className="pointer-events-none absolute right-2 top-2.5 hidden h-5 select-none items-center gap-1 rounded border bg-muted px-1.5 font-mono text-[10px] font-medium opacity-100 sm:flex">
                <span className="text-xs">⌘</span>K
              </kbd>
            </Button>
          </div>

          {/* Right section - Actions */}
          <div className="flex items-center gap-3">
            {/* Quick Actions */}
            <Button
              size="sm"
              className="hidden sm:flex gap-2 bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700 text-white shadow-lg shadow-purple-500/25"
            >
              <Plus className="h-4 w-4" />
              <span>Quick Add</span>
              <Sparkles className="h-3 w-3" />
            </Button>

            {/* Notifications with animation */}
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="ghost" size="icon" className="relative hover:bg-accent/80">
                  <Bell className="h-5 w-5" />
                  <span className="absolute -top-1 -right-1 flex h-5 w-5">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-75"></span>
                    <Badge
                      variant="destructive"
                      className="relative inline-flex h-5 w-5 rounded-full items-center justify-center p-0 text-[10px] font-bold"
                    >
                      3
                    </Badge>
                  </span>
                  <span className="sr-only">Notifications</span>
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" className="w-96">
                <DropdownMenuLabel className="flex items-center justify-between">
                  <span>Notifications</span>
                  <Button variant="ghost" size="sm" className="h-auto p-1 text-xs">
                    Mark all as read
                  </Button>
                </DropdownMenuLabel>
                <DropdownMenuSeparator />
                <div className="max-h-[400px] overflow-y-auto">
                  <div className="space-y-1 p-1">
                    {[
                      {
                        title: "Budget Alert",
                        desc: "You've spent 80% of your monthly budget",
                        time: "2 hours ago",
                        color: "bg-orange-500",
                        icon: "⚠️",
                      },
                      {
                        title: "Income Added",
                        desc: "Salary payment received: ₹45,000",
                        time: "1 day ago",
                        color: "bg-green-500",
                        icon: "💰",
                      },
                      {
                        title: "Goal Achieved!",
                        desc: "Congratulations! You've reached your savings goal",
                        time: "2 days ago",
                        color: "bg-purple-500",
                        icon: "🎉",
                      },
                      {
                        title: "Large Transaction",
                        desc: "Unusual spending detected: ₹12,500",
                        time: "3 days ago",
                        color: "bg-red-500",
                        icon: "💳",
                      },
                    ].map((notif, i) => (
                      <div
                        key={i}
                        className="flex items-start gap-3 rounded-lg p-3 hover:bg-muted/50 cursor-pointer transition-colors group"
                      >
                        <div className="relative mt-1">
                          <div className={cn("h-2 w-2 rounded-full", notif.color)} />
                          {i === 0 && (
                            <div className={cn("absolute inset-0 h-2 w-2 rounded-full animate-ping", notif.color)} />
                          )}
                        </div>
                        <div className="flex-1 space-y-1">
                          <p className="text-sm font-medium flex items-center gap-1">
                            <span className="text-base">{notif.icon}</span>
                            {notif.title}
                          </p>
                          <p className="text-xs text-muted-foreground line-clamp-2">
                            {notif.desc}
                          </p>
                          <p className="text-xs text-muted-foreground/70">{notif.time}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
                <DropdownMenuSeparator />
                <div className="p-2">
                  <Button variant="ghost" className="w-full justify-center text-sm">
                    View all notifications
                  </Button>
                </div>
              </DropdownMenuContent>
            </DropdownMenu>

            {/* Theme toggle */}
            <ThemeToggle />

            {/* User menu with enhanced design */}
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="ghost" className="relative h-10 w-10 rounded-xl">
                  <Avatar className="h-10 w-10 border-2 border-primary/20">
                    <AvatarImage src="/avatar.jpg" alt="User" />
                    <AvatarFallback className="bg-gradient-to-br from-purple-600 via-pink-600 to-orange-600 text-white font-bold">
                      JD
                    </AvatarFallback>
                  </Avatar>
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent className="w-64" align="end" forceMount>
                <DropdownMenuLabel className="font-normal">
                  <div className="flex items-center gap-3">
                    <Avatar className="h-12 w-12">
                      <AvatarFallback className="bg-gradient-to-br from-purple-600 via-pink-600 to-orange-600 text-white">
                        JD
                      </AvatarFallback>
                    </Avatar>
                    <div className="flex flex-col space-y-1.5">
                      <p className="text-sm font-semibold leading-none">John Doe</p>
                      <p className="text-xs leading-none text-muted-foreground">
                        john@example.com
                      </p>
                      <Badge variant="secondary" className="w-fit text-xs px-1.5 py-0">
                        <Sparkles className="h-3 w-3 mr-1" />
                        Premium
                      </Badge>
                    </div>
                  </div>
                </DropdownMenuLabel>
                <DropdownMenuSeparator />
                <DropdownMenuGroup>
                  <DropdownMenuItem>
                    <User className="mr-2 h-4 w-4" />
                    <span>Profile</span>
                    <DropdownMenuShortcut>⇧⌘P</DropdownMenuShortcut>
                  </DropdownMenuItem>
                  <DropdownMenuItem>
                    <CreditCard className="mr-2 h-4 w-4" />
                    <span>Billing</span>
                    <DropdownMenuShortcut>⌘B</DropdownMenuShortcut>
                  </DropdownMenuItem>
                  <DropdownMenuItem>
                    <Settings className="mr-2 h-4 w-4" />
                    <span>Settings</span>
                    <DropdownMenuShortcut>⌘S</DropdownMenuShortcut>
                  </DropdownMenuItem>
                </DropdownMenuGroup>
                <DropdownMenuSeparator />
                <DropdownMenuItem className="text-red-600 focus:text-red-600">
                  <LogOut className="mr-2 h-4 w-4" />
                  <span>Log out</span>
                  <DropdownMenuShortcut>⇧⌘Q</DropdownMenuShortcut>
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>
        </div>
      </header>

      {/* Command Dialog */}
      <CommandDialog open={open} onOpenChange={setOpen}>
        <CommandInput placeholder="Type a command or search..." />
        <CommandList>
          <CommandEmpty>No results found.</CommandEmpty>
          <CommandGroup heading="Quick Actions">
            <CommandItem onSelect={() => setOpen(false)}>
              <Plus className="mr-2 h-4 w-4" />
              <span>Add Transaction</span>
            </CommandItem>
            <CommandItem onSelect={() => setOpen(false)}>
              <CreditCard className="mr-2 h-4 w-4" />
              <span>Add Income</span>
            </CommandItem>
            <CommandItem onSelect={() => setOpen(false)}>
              <Bell className="mr-2 h-4 w-4" />
              <span>Set Budget Alert</span>
            </CommandItem>
          </CommandGroup>
          <CommandSeparator />
          <CommandGroup heading="Navigation">
            <CommandItem onSelect={() => setOpen(false)}>
              <Search className="mr-2 h-4 w-4" />
              <span>Search Transactions</span>
            </CommandItem>
            <CommandItem onSelect={() => setOpen(false)}>
              <Settings className="mr-2 h-4 w-4" />
              <span>Settings</span>
            </CommandItem>
          </CommandGroup>
        </CommandList>
      </CommandDialog>
    </>
  )
}