import Image from "next/image";
import { Clock, Users } from "lucide-react";
import { TiltCard } from "./TiltCard";
import { StarRating } from "./StarRating";
import { Badge } from "./Badge";
import type { Course } from "@/data/courses";

export function CourseCard({ course }: { course: Course }) {
  return (
    <TiltCard className="group h-full">
      <div className="glass glass-hover flex h-full flex-col overflow-hidden rounded-2xl">
        <div className="relative aspect-[16/10] w-full overflow-hidden">
          <Image
            src={course.thumbnail}
            alt={course.title}
            fill
            sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
            className="object-cover transition-transform duration-500 group-hover:scale-105"
          />
          <div className="absolute left-3 top-3 flex gap-2">
            <Badge className="border-white/10 bg-scrim text-white">{course.category}</Badge>
            {course.bestseller && (
              <Badge className="border-accent-500/40 bg-accent-500/20 text-accent-400">
                Bestseller
              </Badge>
            )}
          </div>
        </div>

        <div className="flex flex-1 flex-col p-5">
          <h3 className="font-heading text-base font-semibold leading-snug text-text-primary">
            {course.title}
          </h3>

          <div className="mt-3 flex items-center gap-2">
            <Image
              src={course.instructor.avatar}
              alt={course.instructor.name}
              width={24}
              height={24}
              className="rounded-full"
            />
            <span className="text-sm text-text-secondary">{course.instructor.name}</span>
          </div>

          <div className="mt-3 flex items-center gap-2 text-sm text-text-secondary">
            <span className="font-semibold text-warning-500">{course.rating.toFixed(1)}</span>
            <StarRating rating={course.rating} />
            <span className="text-text-muted">({course.reviewCount.toLocaleString()})</span>
          </div>

          <div className="mt-3 flex items-center gap-4 text-xs text-text-muted">
            <span className="flex items-center gap-1">
              <Clock className="h-3.5 w-3.5" /> {course.durationHours}h
            </span>
            <span className="flex items-center gap-1">
              <Users className="h-3.5 w-3.5" /> {course.studentCount.toLocaleString()}
            </span>
            <span>{course.level}</span>
          </div>

          <div className="mt-4 flex items-center gap-2 pt-2">
            <span className="font-heading text-lg font-semibold text-text-primary">
              ${course.price.toFixed(2)}
            </span>
            {course.originalPrice && (
              <span className="text-sm text-text-muted line-through">
                ${course.originalPrice.toFixed(2)}
              </span>
            )}
          </div>
        </div>
      </div>
    </TiltCard>
  );
}
