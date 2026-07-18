"use client";

import {
  Code2,
  BarChart3,
  Palette,
  Briefcase,
  BrainCircuit,
  Megaphone,
  Smartphone,
  Cloud,
  type LucideIcon,
} from "lucide-react";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { RevealGroup, staggerItem } from "@/components/ui/Reveal";
import { motion } from "framer-motion";
import { categories } from "@/data/categories";

const iconMap: Record<string, LucideIcon> = {
  Code2,
  BarChart3,
  Palette,
  Briefcase,
  BrainCircuit,
  Megaphone,
  Smartphone,
  Cloud,
};

const accentClasses = {
  accent: "text-accent-400 bg-accent-500/10 group-hover:bg-accent-500/20",
  brand: "text-brand-400 bg-brand-500/10 group-hover:bg-brand-500/20",
  violet: "text-violet-500 bg-violet-500/10 group-hover:bg-violet-500/20",
};

export function Categories() {
  return (
    <section id="categories" className="relative px-6 py-24 md:px-8 md:py-32">
      <div className="mx-auto max-w-7xl">
        <SectionHeading
          eyebrow="Browse by Category"
          title="Find the right path for you"
          subtitle="From code to canvas — explore courses across every in-demand field."
        />

        <RevealGroup className="mt-14 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
          {categories.map((category) => {
            const Icon = iconMap[category.icon];
            return (
              <motion.div key={category.id} variants={staggerItem}>
                <div className="glass glass-hover group flex cursor-pointer flex-col items-center gap-3 rounded-2xl px-4 py-8 text-center">
                  <span
                    className={`flex h-12 w-12 items-center justify-center rounded-xl transition-colors duration-300 ${accentClasses[category.accent]}`}
                  >
                    <Icon className="h-6 w-6" />
                  </span>
                  <span className="text-sm font-medium text-text-primary">
                    {category.name}
                  </span>
                  <span className="text-xs text-text-muted">
                    {category.courseCount} courses
                  </span>
                </div>
              </motion.div>
            );
          })}
        </RevealGroup>
      </div>
    </section>
  );
}
