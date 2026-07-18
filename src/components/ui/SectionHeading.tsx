import { Reveal } from "./Reveal";

interface SectionHeadingProps {
  eyebrow: string;
  title: string;
  subtitle?: string;
  align?: "center" | "left";
}

export function SectionHeading({
  eyebrow,
  title,
  subtitle,
  align = "center",
}: SectionHeadingProps) {
  return (
    <Reveal
      className={`mx-auto max-w-2xl ${align === "center" ? "text-center" : "text-left mx-0"}`}
    >
      <span className="inline-block rounded-full border border-glass-border bg-glass-fill px-4 py-1.5 text-xs font-semibold uppercase tracking-widest text-accent-400">
        {eyebrow}
      </span>
      <h2 className="font-heading mt-4 text-3xl font-semibold tracking-tight text-balance sm:text-4xl md:text-5xl">
        {title}
      </h2>
      {subtitle && (
        <p className="mt-4 text-base text-text-secondary sm:text-lg">{subtitle}</p>
      )}
    </Reveal>
  );
}
