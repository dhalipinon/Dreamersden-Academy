import Image from "next/image";
import { Quote } from "lucide-react";
import { StarRating } from "./StarRating";
import type { Testimonial } from "@/data/testimonials";

export function TestimonialCard({ testimonial }: { testimonial: Testimonial }) {
  return (
    <div className="glass flex h-full flex-col rounded-2xl p-6">
      <Quote className="h-7 w-7 text-accent-500/40" />
      <p className="mt-3 flex-1 text-sm leading-relaxed text-text-secondary">
        &ldquo;{testimonial.quote}&rdquo;
      </p>
      <div className="mt-5 flex items-center gap-3">
        <Image
          src={testimonial.avatar}
          alt={testimonial.name}
          width={40}
          height={40}
          className="rounded-full"
        />
        <div>
          <p className="text-sm font-medium text-text-primary">{testimonial.name}</p>
          <p className="text-xs text-text-muted">{testimonial.role}</p>
        </div>
      </div>
      <StarRating rating={testimonial.rating} className="mt-3" />
    </div>
  );
}
