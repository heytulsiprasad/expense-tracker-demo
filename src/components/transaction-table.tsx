"use client"

import * as React from "react"
import { Search, ArrowUpDown, MoreHorizontal, Eye, Edit, Trash2 } from "lucide-react"

import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { Badge } from "@/components/ui/badge"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Skeleton } from "@/components/ui/skeleton"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { cn, formatCurrency, formatDateRelative } from "@/lib/utils"

interface Transaction {
  id: string
  amount: number
  txn_date: string
  category_id: string | null
  merchant: string | null
  description?: string
  type?: "income" | "expense"
}

interface Category {
  id: string
  name: string
  emoji: string | null
}

interface TransactionTableProps {
  transactions: Transaction[]
  categories: Category[]
  loading?: boolean
  onEdit?: (transaction: Transaction) => void
  onDelete?: (transactionId: string) => void
  onView?: (transaction: Transaction) => void
}

type SortField = "date" | "amount" | "merchant" | "category"
type SortDirection = "asc" | "desc"

export function TransactionTable({
  transactions,
  categories,
  loading = false,
  onEdit,
  onDelete,
  onView
}: TransactionTableProps) {
  const [searchTerm, setSearchTerm] = React.useState("")
  const [sortField, setSortField] = React.useState<SortField>("date")
  const [sortDirection, setSortDirection] = React.useState<SortDirection>("desc")
  const [categoryFilter, setCategoryFilter] = React.useState<string>("all")
  const [typeFilter, setTypeFilter] = React.useState<string>("all")

  const categoryMap = React.useMemo(
    () => new Map(categories.map((c) => [c.id, c])),
    [categories]
  )

  // Filter and sort transactions
  const filteredAndSortedTransactions = React.useMemo(() => {
    const filtered = transactions.filter((transaction) => {
      const matchesSearch =
        (transaction.merchant?.toLowerCase().includes(searchTerm.toLowerCase()) ?? false) ||
        (transaction.description?.toLowerCase().includes(searchTerm.toLowerCase()) ?? false) ||
        transaction.amount.toString().includes(searchTerm)

      const matchesCategory =
        categoryFilter === "all" ||
        transaction.category_id === categoryFilter ||
        (categoryFilter === "uncategorized" && !transaction.category_id)

      const matchesType =
        typeFilter === "all" ||
        (typeFilter === "expense" && transaction.amount > 0) ||
        (typeFilter === "income" && transaction.amount < 0)

      return matchesSearch && matchesCategory && matchesType
    })

    // Sort transactions
    filtered.sort((a, b) => {
      let aValue: string | number | Date
      let bValue: string | number | Date

      switch (sortField) {
        case "date":
          aValue = new Date(a.txn_date)
          bValue = new Date(b.txn_date)
          break
        case "amount":
          aValue = Math.abs(a.amount)
          bValue = Math.abs(b.amount)
          break
        case "merchant":
          aValue = a.merchant?.toLowerCase() || ""
          bValue = b.merchant?.toLowerCase() || ""
          break
        case "category":
          aValue = categoryMap.get(a.category_id || "")?.name.toLowerCase() || "zzz"
          bValue = categoryMap.get(b.category_id || "")?.name.toLowerCase() || "zzz"
          break
        default:
          return 0
      }

      if (aValue < bValue) return sortDirection === "asc" ? -1 : 1
      if (aValue > bValue) return sortDirection === "asc" ? 1 : -1
      return 0
    })

    return filtered
  }, [transactions, searchTerm, sortField, sortDirection, categoryFilter, typeFilter, categoryMap])

  const handleSort = (field: SortField) => {
    if (sortField === field) {
      setSortDirection(sortDirection === "asc" ? "desc" : "asc")
    } else {
      setSortField(field)
      setSortDirection("asc")
    }
  }

  const getSortIcon = (field: SortField) => {
    if (sortField !== field) return <ArrowUpDown className="h-4 w-4" />
    return (
      <ArrowUpDown
        className={cn(
          "h-4 w-4",
          sortDirection === "desc" && "rotate-180"
        )}
      />
    )
  }

  if (loading) {
    return (
      <Card>
        <CardHeader>
          <CardTitle>Recent Transactions</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            <div className="flex items-center gap-4">
              <Skeleton className="h-10 flex-1" />
              <Skeleton className="h-10 w-32" />
              <Skeleton className="h-10 w-32" />
            </div>
            <div className="space-y-2">
              {Array.from({ length: 5 }).map((_, i) => (
                <Skeleton key={i} className="h-12 w-full" />
              ))}
            </div>
          </div>
        </CardContent>
      </Card>
    )
  }

  return (
    <Card>
      <CardHeader>
        <div className="flex items-center justify-between">
          <CardTitle>Recent Transactions</CardTitle>
          <Badge variant="outline">
            {filteredAndSortedTransactions.length} of {transactions.length}
          </Badge>
        </div>
      </CardHeader>
      <CardContent>
        {/* Filters */}
        <div className="flex items-center gap-4 mb-6">
          <div className="relative flex-1 max-w-sm">
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <Input
              placeholder="Search transactions..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10"
            />
          </div>

          <Select value={categoryFilter} onValueChange={setCategoryFilter}>
            <SelectTrigger className="w-48">
              <SelectValue placeholder="All categories" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All categories</SelectItem>
              <SelectItem value="uncategorized">Uncategorized</SelectItem>
              {categories.map((category) => (
                <SelectItem key={category.id} value={category.id}>
                  {category.emoji} {category.name}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>

          <Select value={typeFilter} onValueChange={setTypeFilter}>
            <SelectTrigger className="w-32">
              <SelectValue placeholder="Type" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All</SelectItem>
              <SelectItem value="expense">Expenses</SelectItem>
              <SelectItem value="income">Income</SelectItem>
            </SelectContent>
          </Select>
        </div>

        {/* Table */}
        <div className="rounded-md border">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead
                  className="cursor-pointer hover:bg-muted/50"
                  onClick={() => handleSort("date")}
                >
                  <div className="flex items-center gap-2">
                    Date
                    {getSortIcon("date")}
                  </div>
                </TableHead>
                <TableHead
                  className="cursor-pointer hover:bg-muted/50"
                  onClick={() => handleSort("merchant")}
                >
                  <div className="flex items-center gap-2">
                    Merchant
                    {getSortIcon("merchant")}
                  </div>
                </TableHead>
                <TableHead
                  className="cursor-pointer hover:bg-muted/50"
                  onClick={() => handleSort("category")}
                >
                  <div className="flex items-center gap-2">
                    Category
                    {getSortIcon("category")}
                  </div>
                </TableHead>
                <TableHead
                  className="text-right cursor-pointer hover:bg-muted/50"
                  onClick={() => handleSort("amount")}
                >
                  <div className="flex items-center justify-end gap-2">
                    Amount
                    {getSortIcon("amount")}
                  </div>
                </TableHead>
                <TableHead className="w-12"></TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredAndSortedTransactions.length === 0 ? (
                <TableRow>
                  <TableCell colSpan={5} className="text-center py-6 text-muted-foreground">
                    {searchTerm || categoryFilter !== "all" || typeFilter !== "all"
                      ? "No transactions found matching your filters"
                      : "No transactions yet"}
                  </TableCell>
                </TableRow>
              ) : (
                filteredAndSortedTransactions.map((transaction) => {
                  const category = transaction.category_id
                    ? categoryMap.get(transaction.category_id)
                    : null
                  const isIncome = transaction.amount < 0
                  const amount = Math.abs(transaction.amount)

                  return (
                    <TableRow key={transaction.id} className="hover:bg-muted/50">
                      <TableCell>
                        <div className="space-y-1">
                          <div className="font-medium">
                            {formatDateRelative(transaction.txn_date)}
                          </div>
                          <div className="text-xs text-muted-foreground">
                            {new Date(transaction.txn_date).toLocaleDateString()}
                          </div>
                        </div>
                      </TableCell>
                      <TableCell>
                        <div className="space-y-1">
                          <div className="font-medium">
                            {transaction.merchant || "—"}
                          </div>
                          {transaction.description && (
                            <div className="text-xs text-muted-foreground truncate max-w-[200px]">
                              {transaction.description}
                            </div>
                          )}
                        </div>
                      </TableCell>
                      <TableCell>
                        {category ? (
                          <Badge variant="outline" className="gap-1">
                            <span>{category.emoji}</span>
                            <span>{category.name}</span>
                          </Badge>
                        ) : (
                          <Badge variant="secondary">Uncategorized</Badge>
                        )}
                      </TableCell>
                      <TableCell className="text-right">
                        <div className={cn(
                          "font-semibold",
                          isIncome ? "text-green-600" : "text-red-600"
                        )}>
                          {isIncome ? "+" : "-"}{formatCurrency(amount)}
                        </div>
                      </TableCell>
                      <TableCell>
                        <DropdownMenu>
                          <DropdownMenuTrigger asChild>
                            <Button variant="ghost" size="icon" className="h-8 w-8">
                              <MoreHorizontal className="h-4 w-4" />
                              <span className="sr-only">Open menu</span>
                            </Button>
                          </DropdownMenuTrigger>
                          <DropdownMenuContent align="end">
                            <DropdownMenuLabel>Actions</DropdownMenuLabel>
                            <DropdownMenuSeparator />
                            {onView && (
                              <DropdownMenuItem onClick={() => onView(transaction)}>
                                <Eye className="mr-2 h-4 w-4" />
                                View details
                              </DropdownMenuItem>
                            )}
                            {onEdit && (
                              <DropdownMenuItem onClick={() => onEdit(transaction)}>
                                <Edit className="mr-2 h-4 w-4" />
                                Edit
                              </DropdownMenuItem>
                            )}
                            {onDelete && (
                              <DropdownMenuItem
                                onClick={() => onDelete(transaction.id)}
                                className="text-red-600"
                              >
                                <Trash2 className="mr-2 h-4 w-4" />
                                Delete
                              </DropdownMenuItem>
                            )}
                          </DropdownMenuContent>
                        </DropdownMenu>
                      </TableCell>
                    </TableRow>
                  )
                })
              )}
            </TableBody>
          </Table>
        </div>
      </CardContent>
    </Card>
  )
}