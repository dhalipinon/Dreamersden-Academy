"use client";

import { Check, Star } from "lucide-react";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { RevealGroup, staggerItem } from "@/components/ui/Reveal";
import { Button } from "@/components/ui/Button";
import { motion } from "framer-motion";

const tiers = [
  {
    name: "Single Course",
    price: "from $11.99",
    description: "Perfect if you know exactly what you want to learn next.",
    features: [
      "Lifetime access to the course",
      "Certificate of completion",
      "Downloadable resources",
      "Access on mobile & desktop",
    ],
    highlighted: false,
  },
  {
    name: "Course Bundle",
    price: "from $39.99",
    description: "Buy a curated bundle of related courses and save up to 60%.",
    features: [
      "Everything in Single Course",
      "3-5 courses in one learning path",
      "Priority instructor Q&A",
      "Bonus project templates",
    ],
    highlighted: true,
  },
  {
    name: "Team License",
    price: "Custom pricing",
    description: "Bulk course licenses for teams of 5 or more.",
    features: [
      "Everything in Course Bundle",
      "Centralized team dashboard",
      "Usage analytics & reporting",
      "Dedicated account manager",
    ],
    highlighted: false,
  },
];

export function Pricing() {
  return (
    <section id="pricing" className="relative px-6 py-24 md:px-8 md:py-32">
      <div className="mx-auto max-w-7xl">
        <SectionHeading
          eyebrow="Simple Pricing"
          title="Pay only for what you learn"
          subtitle="No subscriptions required — buy individual courses or save with a bundle."
        />

        <RevealGroup className="mt-14 grid grid-cols-1 gap-6 lg:grid-cols-3">
          {tiers.map((tier) => (
            <motion.div key={tier.name} variants={staggerItem}>
              <div
                className={
                  tier.highlighted
                    ? "gradient-border-rotate glass glow-shadow relative flex h-full scale-100 flex-col rounded-2xl p-8 lg:scale-105"
                    : "glass relative flex h-full flex-col rounded-2xl p-8"
                }
              >
                {tier.highlighted && (
                  <span className="absolute -top-3 left-1/2 flex -translate-x-1/2 items-center gap-1 rounded-full bg-gradient-to-r from-brand-500 to-accent-500 px-3 py-1 text-xs font-semibold text-white">
                    <Star className="h-3 w-3 fill-white" /> Most Popular
                  </span>
                )}
                <h3 className="font-heading text-lg font-semibold text-text-primary">
                  {tier.name}
                </h3>
                <p className="font-heading mt-3 text-3xl font-bold text-gradient">
                  {tier.price}
                </p>
                <p className="mt-2 text-sm text-text-secondary">{tier.description}</p>

                <ul className="mt-6 flex-1 space-y-3">
                  {tier.features.map((feature) => (
                    <li key={feature} className="flex items-start gap-2 text-sm text-text-secondary">
                      <Check className="mt-0.5 h-4 w-4 shrink-0 text-accent-400" />
                      {feature}
                    </li>
                  ))}
                </ul>

                <Button
                  href="#courses"
                  variant={tier.highlighted ? "primary" : "outline"}
                  className="mt-8 w-full"
                >
                  Get Started
                </Button>
              </div>
            </motion.div>
          ))}
        </RevealGroup>
      </div>
    </section>
  );
}
