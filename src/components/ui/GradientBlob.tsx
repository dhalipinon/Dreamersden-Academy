import { cn } from "@/lib/utils";

interface GradientBlobProps {
  className?: string;
  color?: "brand" | "accent" | "violet";
  animation?: "blob-drift-1" | "blob-drift-2" | "blob-drift-3";
}

const colorMap = {
  brand: "bg-brand-500/40",
  accent: "bg-accent-500/30",
  violet: "bg-violet-500/30",
};

const animationMap = {
  "blob-drift-1": "animate-blob-drift-1",
  "blob-drift-2": "animate-blob-drift-2",
  "blob-drift-3": "animate-blob-drift-3",
};

export function GradientBlob({
  className,
  color = "brand",
  animation = "blob-drift-1",
}: GradientBlobProps) {
  return (
    <div
      aria-hidden
      className={cn("blob", colorMap[color], animationMap[animation], className)}
    />
  );
}
