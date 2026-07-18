import { StatCounter } from "@/components/ui/StatCounter";
import { Reveal } from "@/components/ui/Reveal";
import { siteStats } from "@/data/stats";

export function TrustStats() {
  return (
    <section className="relative z-10 -mt-16 px-6 md:px-8">
      <Reveal className="glass mx-auto grid max-w-6xl grid-cols-2 gap-8 rounded-3xl px-8 py-10 sm:grid-cols-4">
        <StatCounter value={siteStats.students} suffix="+" label="Students Enrolled" />
        <StatCounter value={siteStats.courses} suffix="+" label="Courses Available" />
        <StatCounter value={siteStats.instructors} suffix="+" label="Expert Instructors" />
        <StatCounter value={siteStats.avgRating} decimals={1} label="Average Rating" />
      </Reveal>
    </section>
  );
}
