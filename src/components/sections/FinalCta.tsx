import { ArrowRight } from "lucide-react";
import { Reveal } from "@/components/ui/Reveal";
import { Button } from "@/components/ui/Button";
import { GradientBlob } from "@/components/ui/GradientBlob";

export function FinalCta() {
  return (
    <section className="relative px-6 py-24 md:px-8">
      <div className="relative mx-auto max-w-5xl overflow-hidden rounded-3xl">
        <div className="mesh-bg absolute inset-0" />
        <GradientBlob color="accent" animation="blob-drift-2" className="left-1/4 top-[-20%] h-72 w-72" />
        <GradientBlob color="violet" animation="blob-drift-3" className="right-1/4 bottom-[-20%] h-72 w-72" />
        <div className="glass relative flex flex-col items-center gap-6 px-8 py-16 text-center md:py-20">
          <Reveal>
            <h2 className="font-heading text-3xl font-bold tracking-tight text-balance sm:text-4xl md:text-5xl">
              Start learning <span className="text-gradient">today</span>
            </h2>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="max-w-xl text-base text-text-secondary sm:text-lg">
              Join 52,000+ learners building real skills with Dreamersden Academy.
              Browse our course catalog and start your first lesson in minutes.
            </p>
          </Reveal>
          <Reveal delay={0.2}>
            <Button href="#courses" size="lg" className="animate-glow-pulse">
              Browse Courses <ArrowRight className="h-4 w-4" />
            </Button>
          </Reveal>
          <Reveal delay={0.3}>
            <p className="text-xs text-text-muted">No credit card required to browse</p>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
