"use client";

import { Infinity as InfinityIcon, Award, Users2, Sparkles } from "lucide-react";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { RevealGroup, staggerItem } from "@/components/ui/Reveal";
import { motion } from "framer-motion";

const features = [
  {
    icon: InfinityIcon,
    title: "Lifetime Access",
    description:
      "Buy once, learn forever. Every course update is yours automatically, at no extra cost.",
  },
  {
    icon: Award,
    title: "Verified Certificates",
    description:
      "Earn a shareable certificate for every course you complete, backed by real project work.",
  },
  {
    icon: Sparkles,
    title: "Expert-Led Curriculum",
    description:
      "Learn from instructors who've actually shipped products at top companies and startups.",
  },
  {
    icon: Users2,
    title: "Community & Mentorship",
    description:
      "Get unstuck fast with peer discussions, Q&A, and instructor office hours.",
  },
];

export function WhyChooseUs() {
  return (
    <section className="relative px-6 py-24 md:px-8 md:py-32">
      <div className="mx-auto max-w-7xl">
        <SectionHeading
          eyebrow="Why Dreamersden"
          title="Everything you need to actually finish"
          subtitle="Built to keep you learning — not just enrolling."
        />

        <RevealGroup className="mt-14 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {features.map((feature) => (
            <motion.div key={feature.title} variants={staggerItem}>
              <div className="glass glass-hover h-full rounded-2xl p-6">
                <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-brand-500/20 to-accent-500/20 text-accent-400">
                  <feature.icon className="h-6 w-6" />
                </span>
                <h3 className="font-heading mt-4 text-base font-semibold text-text-primary">
                  {feature.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-text-secondary">
                  {feature.description}
                </p>
              </div>
            </motion.div>
          ))}
        </RevealGroup>
      </div>
    </section>
  );
}
