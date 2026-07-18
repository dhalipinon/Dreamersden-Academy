import { Search, BookOpenCheck, Award, Rocket } from "lucide-react";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";

const steps = [
  { icon: Search, title: "Browse & Enroll", description: "Find the perfect course from 1,200+ options across every field." },
  { icon: BookOpenCheck, title: "Learn at Your Pace", description: "Self-paced video lessons, projects, and quizzes — no deadlines." },
  { icon: Award, title: "Get Certified", description: "Complete the course and earn a shareable certificate." },
  { icon: Rocket, title: "Land Your Dream Job", description: "Apply your new skills with a portfolio-ready project." },
];

export function HowItWorks() {
  return (
    <section id="how-it-works" className="relative px-6 py-24 md:px-8 md:py-32">
      <div className="mx-auto max-w-7xl">
        <SectionHeading
          eyebrow="How It Works"
          title="Your path from curious to certified"
          subtitle="Four simple steps between you and your next career move."
        />

        <div className="relative mt-16 grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-4">
          <div className="absolute top-8 left-0 right-0 hidden h-px bg-gradient-to-r from-transparent via-accent-500/50 to-transparent lg:block" />
          {steps.map((step, i) => (
            <Reveal key={step.title} delay={i * 0.1} className="relative text-center">
              <div className="glass glow-shadow relative z-10 mx-auto flex h-16 w-16 items-center justify-center rounded-full">
                <step.icon className="h-6 w-6 text-accent-400" />
                <span className="font-heading absolute -right-1 -top-1 flex h-6 w-6 items-center justify-center rounded-full bg-gradient-to-br from-brand-500 to-accent-500 text-xs font-bold text-white">
                  {i + 1}
                </span>
              </div>
              <h3 className="font-heading mt-5 text-base font-semibold text-text-primary">
                {step.title}
              </h3>
              <p className="mt-2 text-sm text-text-secondary">{step.description}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
