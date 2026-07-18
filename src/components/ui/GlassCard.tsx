import { type HTMLAttributes } from "react";
import { cn } from "@/lib/utils";

interface GlassCardProps extends HTMLAttributes<HTMLDivElement> {
  glow?: boolean;
}

export function GlassCard({ className, glow, ...props }: GlassCardProps) {
  return (
    <div
      className={cn(
        "glass glass-hover rounded-2xl",
        glow && "glow-shadow",
        className,
      )}
      {...props}
    />
  );
}
