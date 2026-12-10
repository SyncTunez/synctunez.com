import { cn } from "@/lib/utils";

export function SectionHeading({
  eyebrow,
  title,
  description,
  className,
}: {
  eyebrow: string;
  title: string;
  description?: string;
  className?: string;
}) {
  return (
    <div className={cn("mb-12 max-w-2xl", className)}>
      <p className="text-sm font-medium text-primary">{eyebrow}</p>
      <h2 className="mt-3 text-3xl font-semibold tracking-[-0.03em] sm:text-[2.75rem] sm:leading-[1.1]">
        {title}
      </h2>
      {description && (
        <p className="mt-4 text-lg leading-relaxed text-muted-foreground">{description}</p>
      )}
    </div>
  );
}

/** Shared surface for every content block on the landing page. */
export const cardClass = "rounded-2xl border border-border bg-card";

type Tone = "default" | "muted" | "tint" | "primary";

const tones: Record<Tone, string> = {
  default: "",
  muted: "border-y border-border bg-muted/70 dark:bg-black/20",
  tint: "border-y border-primary/15 bg-primary/[0.045] dark:bg-primary/[0.06]",
  primary: "bg-primary text-primary-foreground",
};

/** Full-width band with a centred content column. */
export function Section({
  id,
  tone = "default",
  className,
  children,
}: {
  id?: string;
  tone?: Tone;
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <section id={id} className={cn("scroll-mt-6", tones[tone])}>
      <div className={cn("mx-auto w-full max-w-6xl px-6 py-20 lg:px-10 lg:py-24", className)}>
        {children}
      </div>
    </section>
  );
}
