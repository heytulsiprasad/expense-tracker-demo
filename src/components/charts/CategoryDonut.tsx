"use client";

import React, { useMemo } from "react";
import { cn } from "@/lib/utils";

export type DonutSlice = {
  label: string;
  value: number; // absolute amount
  color: string; // any CSS color
};

type Props = {
  slices: DonutSlice[];
  size?: number; // px
  thickness?: number; // px
  className?: string;
};

export default function CategoryDonut({ slices, size = 140, thickness = 18, className }: Props) {
  const total = Math.max(0, slices.reduce((a, s) => a + (s.value || 0), 0));

  const gradient = useMemo(() => {
    if (total <= 0) return "conic-gradient(var(--color-border) 0 360deg)";
    let acc = 0;
    const parts: string[] = [];
    for (const s of slices) {
      const angle = (s.value / total) * 360;
      const from = acc;
      const to = acc + angle;
      parts.push(`${s.color} ${from}deg ${to}deg`);
      acc = to;
    }
    return `conic-gradient(${parts.join(", ")})`;
  }, [slices, total]);

  const radius = size / 2;
  const inner = Math.max(0, radius - thickness);

  return (
    <div className={cn("flex items-center gap-4", className)}>
      <div
        className="relative grid place-items-center rounded-full"
        style={{ width: size, height: size, backgroundImage: gradient }}
      >
        <div
          className="rounded-full bg-background"
          style={{ width: inner * 2, height: inner * 2 }}
        />
      </div>
      <div className="grid gap-2 text-sm">
        {slices.map((s) => (
          <div key={s.label} className="flex items-center gap-2">
            <span className="size-3 rounded-sm" style={{ background: s.color }} />
            <span className="text-muted-foreground">
              {s.label}
              {total > 0 ? (
                <>
                  {" "}
                  <span className="text-foreground font-medium">
                    {Math.round((s.value / total) * 100)}%
                  </span>
                </>
              ) : null}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

