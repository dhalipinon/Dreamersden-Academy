"use client";

import { useCountUp } from "@/lib/useCountUp";

interface StatCounterProps {
  value: number;
  suffix?: string;
  prefix?: string;
  decimals?: number;
  label: string;
}

export function StatCounter({ value, suffix = "", prefix = "", decimals = 0, label }: StatCounterProps) {
  const { ref, formatted } = useCountUp(value, { decimals });

  return (
    <div ref={ref} className="text-center">
      <p className="font-heading text-3xl font-semibold text-gradient sm:text-4xl">
        {prefix}
        {formatted}
        {suffix}
      </p>
      <p className="mt-1 text-sm text-text-secondary">{label}</p>
    </div>
  );
}
