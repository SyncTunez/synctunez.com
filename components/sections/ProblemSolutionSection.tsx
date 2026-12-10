import { ArrowDown } from "lucide-react";
import { Section, SectionHeading, cardClass } from "@/components/sections/SectionHeading";

const rows = [
  {
    before: "The endless scroll",
    beforeBody: "Searching for the song that works for everyone, and landing on blank stares.",
    after: "Ready to play",
    afterBody: "Import once and the right music is waiting.",
  },
  {
    before: "The skip battle",
    beforeBody: "Everyone has an opinion, so nobody enjoys what's playing.",
    after: "Uninterrupted flow",
    afterBody: "Every track is already someone's favourite.",
  },
  {
    before: "The unplayed anthem",
    beforeBody: "Niche favourites stay hidden for fear of an awkward pause.",
    after: "Shared discoveries",
    afterBody: "Hidden gems become group favourites.",
  },
];

export function ProblemSolutionSection() {
  return (
    <Section id="problems-solutions" tone="tint">
      <SectionHeading
        eyebrow="Why SyncTunez"
        title="All the music, none of the negotiating."
      />

      <div className="grid gap-4 md:grid-cols-3">
        {rows.map((row) => (
          <div key={row.before} className={`overflow-hidden ${cardClass}`}>
            <div className="p-6">
              <p className="text-xs font-medium uppercase tracking-wider text-muted-foreground">Before</p>
              <h3 className="mt-2 font-semibold text-muted-foreground line-through decoration-muted-foreground/40">
                {row.before}
              </h3>
              <p className="mt-1 text-sm text-muted-foreground">{row.beforeBody}</p>
            </div>
            <div className="relative border-t border-border bg-primary/[0.06] p-6">
              <span className="absolute -top-3.5 left-6 flex size-7 items-center justify-center rounded-full border border-border bg-card">
                <ArrowDown className="size-3.5 text-primary" aria-hidden />
              </span>
              <p className="text-xs font-medium uppercase tracking-wider text-primary">With SyncTunez</p>
              <h3 className="mt-2 font-semibold">{row.after}</h3>
              <p className="mt-1 text-sm text-muted-foreground">{row.afterBody}</p>
            </div>
          </div>
        ))}
      </div>
    </Section>
  );
}
