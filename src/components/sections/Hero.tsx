"use client";

import Image from "next/image";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { ArrowRight, ChevronDown, PlayCircle } from "lucide-react";
import { type MouseEvent } from "react";
import { Button } from "@/components/ui/Button";
import { GradientBlob } from "@/components/ui/GradientBlob";
import { Badge } from "@/components/ui/Badge";

const headline = ["Learn Skills That", "Shape Your Future"];

export function Hero() {
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const springConfig = { stiffness: 150, damping: 20 };
  const rotateX = useSpring(useTransform(y, [-0.5, 0.5], [8, -8]), springConfig);
  const rotateY = useSpring(useTransform(x, [-0.5, 0.5], [-8, 8]), springConfig);

  function handleMouseMove(e: MouseEvent<HTMLDivElement>) {
    const rect = e.currentTarget.getBoundingClientRect();
    x.set((e.clientX - rect.left) / rect.width - 0.5);
    y.set((e.clientY - rect.top) / rect.height - 0.5);
  }

  return (
    <section className="relative overflow-hidden pt-36 pb-28 md:pt-44 md:pb-36">
      <div className="mesh-bg absolute inset-0" />
      <GradientBlob color="brand" animation="blob-drift-1" className="left-[-10%] top-[-10%] h-96 w-96" />
      <GradientBlob color="accent" animation="blob-drift-2" className="right-[-5%] top-20 h-80 w-80" />
      <GradientBlob color="violet" animation="blob-drift-3" className="bottom-[-15%] left-1/3 h-96 w-96" />

      <div className="relative mx-auto grid max-w-7xl grid-cols-1 items-center gap-16 px-6 md:px-8 lg:grid-cols-[1.1fr_0.9fr]">
        <div>
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <Badge className="border-accent-500/30 bg-accent-500/10 text-accent-400">
              🚀 Trusted by 52,000+ learners worldwide
            </Badge>
          </motion.div>

          <h1 className="font-heading mt-6 text-4xl font-bold leading-[1.05] tracking-tight text-balance sm:text-5xl md:text-6xl lg:text-[4.25rem]">
            {headline.map((line, i) => (
              <motion.span
                key={line}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.15 + i * 0.12, ease: [0.16, 1, 0.3, 1] }}
                className={i === 1 ? "text-gradient block" : "block text-text-primary"}
              >
                {line}
              </motion.span>
            ))}
          </h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="mt-6 max-w-xl text-lg text-text-secondary"
          >
            Master in-demand tech, design, and business skills with expert-led,
            project-based courses. Learn at your pace, get certified, and land the job
            you want.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.55 }}
            className="mt-9 flex flex-col gap-4 sm:flex-row sm:items-center"
          >
            <Button href="#courses" size="lg" className="animate-glow-pulse">
              Explore Courses <ArrowRight className="h-4 w-4" />
            </Button>
            <Button href="#how-it-works" variant="outline" size="lg">
              <PlayCircle className="h-4 w-4" /> Watch Demo
            </Button>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.7 }}
            className="mt-10 flex items-center gap-4"
          >
            <div className="flex -space-x-3">
              {[11, 12, 13, 14].map((n) => (
                <Image
                  key={n}
                  src={`/images/instructors/instructor-${n}.jpg`}
                  alt="Student"
                  width={36}
                  height={36}
                  className="rounded-full ring-2 ring-base-900"
                />
              ))}
            </div>
            <p className="text-sm text-text-secondary">
              Join <span className="font-semibold text-text-primary">52,000+</span>{" "}
              learners already growing their careers
            </p>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
          onMouseMove={handleMouseMove}
          onMouseLeave={() => {
            x.set(0);
            y.set(0);
          }}
          style={{ rotateX, rotateY, transformStyle: "preserve-3d", perspective: 1200 }}
          className="relative mx-auto max-w-md max-md:[transform:none!important]"
        >
          <div className="gradient-border-rotate glass relative overflow-hidden rounded-3xl p-2 shadow-2xl">
            <div className="relative aspect-[4/3] overflow-hidden rounded-2xl">
              <Image
                src="/images/hero/dashboard.jpg"
                alt="Dreamersden Academy learning dashboard"
                fill
                priority
                sizes="(min-width: 1024px) 40vw, 90vw"
                className="object-cover"
              />
            </div>
          </div>

          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 1, duration: 0.5 }}
            className="glass glow-shadow absolute -left-8 top-8 rounded-xl px-4 py-3 text-sm max-md:left-2"
            style={{ transform: "translateZ(40px)" }}
          >
            <p className="font-semibold text-text-primary">🎓 Certificate Earned</p>
            <p className="text-xs text-text-muted">Advanced React Development</p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 1.2, duration: 0.5 }}
            className="glass absolute -bottom-6 -right-4 rounded-xl px-4 py-3 text-sm max-md:right-2"
            style={{ transform: "translateZ(40px)" }}
          >
            <p className="font-semibold text-accent-400">+2,400 students</p>
            <p className="text-xs text-text-muted">enrolled this week</p>
          </motion.div>
        </motion.div>
      </div>

      <motion.div
        animate={{ y: [0, 8, 0] }}
        transition={{ duration: 2.2, repeat: Infinity, ease: "easeInOut" }}
        className="absolute bottom-6 left-1/2 -translate-x-1/2 text-text-muted"
      >
        <ChevronDown className="h-6 w-6" />
      </motion.div>
    </section>
  );
}
