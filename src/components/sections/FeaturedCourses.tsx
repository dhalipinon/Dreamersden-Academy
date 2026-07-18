"use client";

import { ArrowRight } from "lucide-react";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { CourseCard } from "@/components/ui/CourseCard";
import { RevealGroup, staggerItem } from "@/components/ui/Reveal";
import { Button } from "@/components/ui/Button";
import { motion } from "framer-motion";
import { courses } from "@/data/courses";

export function FeaturedCourses() {
  return (
    <section id="courses" className="relative px-6 py-24 md:px-8 md:py-32">
      <div className="mx-auto max-w-7xl">
        <div className="flex flex-col items-center justify-between gap-6 md:flex-row md:items-end">
          <SectionHeading
            align="left"
            eyebrow="Featured Courses"
            title="Popular courses picked for you"
            subtitle="Hand-picked, project-based courses taught by industry experts."
          />
          <Button href="#" variant="outline" className="shrink-0">
            Browse all courses <ArrowRight className="h-4 w-4" />
          </Button>
        </div>

        <RevealGroup className="mt-14 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {courses.map((course) => (
            <motion.div key={course.id} variants={staggerItem}>
              <CourseCard course={course} />
            </motion.div>
          ))}
        </RevealGroup>
      </div>
    </section>
  );
}
