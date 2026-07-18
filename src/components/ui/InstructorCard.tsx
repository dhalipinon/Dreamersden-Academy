import Image from "next/image";
import { Users } from "lucide-react";
import { TiltCard } from "./TiltCard";
import { StarRating } from "./StarRating";
import type { Instructor } from "@/data/instructors";

export function InstructorCard({ instructor }: { instructor: Instructor }) {
  return (
    <TiltCard className="group h-full">
      <div className="glass glass-hover relative h-full overflow-hidden rounded-2xl p-6 text-center">
        <div className="relative mx-auto h-20 w-20 overflow-hidden rounded-full ring-2 ring-accent-500/30">
          <Image
            src={instructor.avatar}
            alt={instructor.name}
            fill
            sizes="80px"
            className="object-cover"
          />
        </div>
        <h3 className="font-heading mt-4 text-base font-semibold text-text-primary">
          {instructor.name}
        </h3>
        <p className="mt-1 text-xs text-text-secondary">{instructor.title}</p>

        <div className="mt-3 flex items-center justify-center gap-2 text-xs text-text-muted">
          <StarRating rating={instructor.rating} />
          <span>{instructor.rating}</span>
          <span className="flex items-center gap-1">
            <Users className="h-3.5 w-3.5" />
            {instructor.studentCount.toLocaleString()}
          </span>
        </div>

        <div className="mt-4 flex flex-wrap justify-center gap-1.5">
          {instructor.tags.map((tag) => (
            <span
              key={tag}
              className="rounded-full border border-glass-border bg-glass-fill px-2.5 py-0.5 text-[11px] text-text-secondary"
            >
              {tag}
            </span>
          ))}
        </div>

        <div className="pointer-events-none absolute inset-0 flex items-center justify-center bg-scrim opacity-0 backdrop-blur-sm transition-opacity duration-300 group-hover:opacity-100">
          <span className="rounded-full border border-accent-500/40 bg-accent-500/20 px-4 py-2 text-sm font-medium text-white">
            View Profile
          </span>
        </div>
      </div>
    </TiltCard>
  );
}
