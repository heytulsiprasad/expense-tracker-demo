"use client";

import React from "react";
import { cn } from "@/lib/utils";

type Props = {
  value: number; // 0..1
  amount?: number; // spent
  budget?: number; // total
  className?: string;
};

export default function BudgetProgress({ value, amount, budget, className }: Props) {
  const pct = Math.max(0, Math.min(1, value));
  const over = pct > 1;
  return (
    <div className={cn("space-y-2", className)}>
      <div className="relative h-3 w-full overflow-hidden rounded-full bg-primary/15">
        <div
          className={cn(
            "h-full rounded-full transition-[width] duration-500",
            over ? "bg-destructive" : "bg-primary"
          )}
          style={{ width: `${Math.min(100, pct * 100)}%` }}
        />
        {over && (
          <div className="absolute inset-0 animate-pulse bg-destructive/20" />
        )}
      </div>
      {(amount != null || budget != null) && (
        <div className="flex items-center justify-between text-xs text-muted-foreground">
          <span>Spent: ₹{(amount ?? 0).toLocaleString()}</span>
          <span>Budget: ₹{(budget ?? 0).toLocaleString()}</span>
        </div>
      )}
    </div>
  );
}

