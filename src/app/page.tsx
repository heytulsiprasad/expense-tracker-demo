"use client";

import Link from "next/link";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  DialogFooter,
  DialogClose,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

export default function Home() {
  return (
    <div className="space-y-8">
      <section className="flex items-start justify-between gap-4 flex-wrap">
        <div>
          <h1 className="text-2xl font-semibold">Dashboard</h1>
          <p className="text-muted-foreground mt-1">
            All routes in one place: quick links, stats, and recent activity.
          </p>
        </div>
        <div className="flex items-center gap-2">
          <Dialog>
            <DialogTrigger asChild>
              <Button>Add Transaction</Button>
            </DialogTrigger>
            <DialogContent>
              <DialogHeader>
                <DialogTitle>New Transaction</DialogTitle>
                <DialogDescription>
                  Static demo modal using Shadcn UI components.
                </DialogDescription>
              </DialogHeader>
              <div className="grid gap-3">
                <div className="grid gap-1.5">
                  <Label htmlFor="amount">Amount</Label>
                  <Input id="amount" placeholder="1200.00" />
                </div>
                <div className="grid gap-1.5">
                  <Label htmlFor="merchant">Merchant</Label>
                  <Input id="merchant" placeholder="Grocery Store" />
                </div>
                <div className="grid gap-1.5">
                  <Label htmlFor="note">Note</Label>
                  <Input id="note" placeholder="Weekly supplies" />
                </div>
              </div>
              <DialogFooter>
                <DialogClose asChild>
                  <Button variant="outline">Cancel</Button>
                </DialogClose>
                <Button>Save</Button>
              </DialogFooter>
            </DialogContent>
          </Dialog>
          <Link href="/transactions">
            <Button variant="outline">Go to Transactions</Button>
          </Link>
        </div>
      </section>

      <section className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
        <Card>
          <CardHeader>
            <CardTitle>Total Spend</CardTitle>
            <CardDescription>Month to date</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-semibold">₹ 24,380</div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle>Budget</CardTitle>
            <CardDescription>Current month</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-semibold">₹ 50,000</div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle>Top Category</CardTitle>
            <CardDescription>Static preview</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-semibold">Food</div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle>Receipts</CardTitle>
            <CardDescription>Uploaded this month</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-semibold">8</div>
          </CardContent>
        </Card>
      </section>

      <section className="grid gap-6 lg:grid-cols-3">
        <Card className="lg:col-span-2">
          <CardHeader>
            <div className="flex items-center justify-between">
              <div>
                <CardTitle>Recent Transactions</CardTitle>
                <CardDescription>Static sample rows</CardDescription>
              </div>
              <Link href="/transactions">
                <Button variant="outline">View all</Button>
              </Link>
            </div>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Date</TableHead>
                  <TableHead>Merchant</TableHead>
                  <TableHead>Category</TableHead>
                  <TableHead className="text-right">Amount</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {[
                  { date: "2025-09-01", merchant: "Fresh Mart", category: "Food", amount: "₹ 1,250" },
                  { date: "2025-09-03", merchant: "Metro Rail", category: "Transport", amount: "₹ 80" },
                  { date: "2025-09-04", merchant: "Power Co.", category: "Bills", amount: "₹ 2,300" },
                ].map((row, i) => (
                  <TableRow key={i}>
                    <TableCell>{row.date}</TableCell>
                    <TableCell>{row.merchant}</TableCell>
                    <TableCell>{row.category}</TableCell>
                    <TableCell className="text-right">{row.amount}</TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>
        <div className="grid gap-6">
          <Card>
            <CardHeader>
              <CardTitle>Quick Links</CardTitle>
              <CardDescription>Navigate the app</CardDescription>
            </CardHeader>
            <CardContent className="grid gap-2">
              <Link href="/transactions"><Button variant="ghost" className="justify-start w-full">• Transactions</Button></Link>
              <Link href="/budgets"><Button variant="ghost" className="justify-start w-full">• Budgets</Button></Link>
              <Link href="/settings"><Button variant="ghost" className="justify-start w-full">• Settings</Button></Link>
              <Link href="/dashboard"><Button variant="ghost" className="justify-start w-full">• Dashboard</Button></Link>
            </CardContent>
          </Card>
          <Card>
            <CardHeader>
              <CardTitle>Coach Tip</CardTitle>
              <CardDescription>Static helper text</CardDescription>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground">
                Try uploading a receipt to kick the OCR flow. It will prefill
                fields in the add-transaction dialog.
              </p>
            </CardContent>
          </Card>
        </div>
      </section>
    </div>
  );
}
