"use client";

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

export default function BudgetsPage() {
  return (
    <div className="grid gap-6 max-w-3xl">
      <Card>
        <CardHeader>
          <CardTitle>Monthly Budget</CardTitle>
          <CardDescription>Static preview form</CardDescription>
        </CardHeader>
        <CardContent>
          <form className="grid sm:grid-cols-2 gap-4">
            <div className="grid gap-2">
              <Label htmlFor="month">Month</Label>
              <Input id="month" placeholder="2025-09-01" />
            </div>
            <div className="grid gap-2">
              <Label htmlFor="amount">Amount</Label>
              <Input id="amount" placeholder="50000" />
            </div>
            <div className="sm:col-span-2 flex gap-2">
              <Button>Save</Button>
              <Button variant="outline">Reset</Button>
            </div>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}
