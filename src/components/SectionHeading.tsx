interface SectionHeadingProps {
  eyebrow?: string;
  heading: string;
  description?: string;
  align?: "left" | "center";
}

export function SectionHeading({
  eyebrow,
  heading,
  description,
  align = "left",
}: SectionHeadingProps) {
  return (
    <header
      className={
        align === "center"
          ? "mx-auto max-w-2xl text-center"
          : "max-w-3xl"
      }
    >
      {eyebrow && (
        <p className="mb-3 text-xs font-bold uppercase tracking-[0.22em] text-[var(--accent)]">
          {eyebrow}
        </p>
      )}
      <h2 className="text-3xl font-semibold leading-tight sm:text-4xl lg:text-5xl">
        {heading}
      </h2>
      {description && (
        <p className="mt-5 max-w-2xl text-base leading-7 text-[var(--muted)]">
          {description}
        </p>
      )}
    </header>
  );
}
