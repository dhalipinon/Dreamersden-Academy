"use client";

import { SectionHeading } from "@/components/ui/SectionHeading";
import { InstructorCard } from "@/components/ui/InstructorCard";
import { RevealGroup, staggerItem } from "@/components/ui/Reveal";
import { motion } from "framer-motion";
import { instructors } from "@/data/instructors";

export function Instructors() {
  return (
    <section id="instructors" className="relative px-6 py-24 md:px-8 md:py-32">
      <div className="mx-auto max-w-7xl">
        <SectionHeading
          eyebrow="Meet the Instructors"
          title="Taught by people who've done the work"
          subtitle="Real practitioners from top companies, not just career educators."
        />

        <RevealGroup className="mt-14 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6">
          {instructors.map((instructor) => (
            <motion.div key={instructor.id} variants={staggerItem} className="xl:col-span-2">
              <InstructorCard instructor={instructor} />
            </motion.div>
          ))}
        </RevealGroup>
      </div>
    </section>
  );
}
