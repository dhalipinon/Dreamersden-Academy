import { Star } from "lucide-react";
import { cn } from "@/lib/utils";

export function StarRating({ rating, className }: { rating: number; className?: string }) {
  return (
    <div className={cn("flex items-center gap-0.5", className)}>
      {Array.from({ length: 5 }).map((_, i) => {
        const filled = i < Math.round(rating);
        return (
          <Star
            key={i}
            className={cn(
              "h-3.5 w-3.5",
              filled ? "fill-warning-500 text-warning-500" : "fill-none text-text-muted",
            )}
          />
        );
      })}
    </div>
  );
}
