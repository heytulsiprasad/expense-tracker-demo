"use client";

import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

export default function DashboardPage() {
  return (
    <div className="grid gap-6 md:grid-cols-2">
      <Card>
        <CardHeader>
          <CardTitle>Dashboard has moved</CardTitle>
          <CardDescription>Find everything on the homepage</CardDescription>
        </CardHeader>
        <CardContent className="flex gap-2">
          <Link href="/"><Button>Go Home</Button></Link>
          <Link href="/transactions"><Button variant="outline">Transactions</Button></Link>
        </CardContent>
      </Card>
      <Card>
        <CardHeader>
          <CardTitle>Quick Stats</CardTitle>
          <CardDescription>Static preview</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 gap-4 text-sm">
            <div>
              <div className="text-muted-foreground">This Month</div>
              <div className="text-lg font-semibold">₹ 24,380</div>
            </div>
            <div>
              <div className="text-muted-foreground">Receipts</div>
              <div className="text-lg font-semibold">8</div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
