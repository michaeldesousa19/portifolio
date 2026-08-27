import { Sparkles } from "lucide-react";
import { Reveal } from "./Reveal";

interface SectionHeadingProps {
  title: string;
  subtitle: string;
}

export function SectionHeading({ title, subtitle }: SectionHeadingProps) {
  return (
    <Reveal className="mx-auto mb-12 max-w-2xl text-center md:mb-16">
      <h2 className="text-3xl font-bold tracking-tight md:text-5xl">
        <span className="gradient-text">{title}</span>
      </h2>
      <p className="mt-3 flex items-center justify-center gap-2 text-sm text-slate-400 md:text-base">
        <Sparkles className="h-4 w-4 text-blue-400" aria-hidden />
        {subtitle}
        <Sparkles className="h-4 w-4 text-blue-400" aria-hidden />
      </p>
    </Reveal>
  );
}
