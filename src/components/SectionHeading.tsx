import Reveal from "./Reveal";

type SectionHeadingProps = {
  eyebrow?: string;
  title: string;
  subtitle?: string;
  tone?: "light" | "dark";
};

export default function SectionHeading({ eyebrow, title, subtitle, tone = "light" }: SectionHeadingProps) {
  const dark = tone === "dark";
  return (
    <Reveal>
      <div className="text-center mb-14">
        {eyebrow && (
          <p className="text-xs uppercase tracking-[0.2em] text-acento font-semibold mb-3">
            {eyebrow}
          </p>
        )}
        <h2 className={`font-serif font-bold text-2xl sm:text-3xl ${dark ? "text-white" : "text-marino"}`}>
          {title}
        </h2>
        <span
          className="block w-16 h-[3px] mx-auto mt-4 rounded-full bg-gradient-to-r from-transparent via-acento to-transparent animate-shimmer"
          aria-hidden="true"
        />
        {subtitle && (
          <p className={`mt-4 max-w-2xl mx-auto text-sm sm:text-base ${dark ? "text-white/60" : "text-marino/70"}`}>
            {subtitle}
          </p>
        )}
      </div>
    </Reveal>
  );
}
