import { Check } from "lucide-react";
import { Section, SectionHeading, cardClass } from "@/components/sections/SectionHeading";

const friends = [
  { name: "Talisha", score: 85 },
  { name: "Sam", score: 72 },
  { name: "Priya", score: 64 },
  { name: "Leo", score: 41 },
];

function CardText({ title, body }: { title: string; body: string }) {
  return (
    <div>
      <h3 className="text-lg font-semibold tracking-tight">{title}</h3>
      <p className="mt-1.5 text-muted-foreground">{body}</p>
    </div>
  );
}

export function BenefitsSection() {
  return (
    <Section id="features">
      <SectionHeading
        eyebrow="Features"
        title="Everything you need for the group playlist."
      />

      <div className="grid gap-4 lg:grid-cols-3">
        {/* Compatibility, wide */}
        <div className={`grid gap-8 p-6 sm:grid-cols-2 sm:items-center lg:col-span-2 ${cardClass}`}>
          <CardText
            title="Compatibility scores"
            body="See how closely your taste lines up with each friend, so you know who to sync with first."
          />
          <ul className="space-y-3">
            {friends.map((f) => (
              <li key={f.name} className="grid grid-cols-[4rem_1fr_2.5rem] items-center gap-3 text-sm">
                <span className="font-medium">{f.name}</span>
                <span className="h-2 overflow-hidden rounded-full bg-muted">
                  <span className="block h-full rounded-full bg-primary" style={{ width: `${f.score}%` }} />
                </span>
                <span className="text-right tabular-nums text-muted-foreground">{f.score}%</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Matching */}
        <div className={`flex flex-col gap-6 p-6 ${cardClass}`}>
          <CardText
            title="Instant matching"
            body="Keep what you share, plus the best of each library."
          />
          <div className="mt-auto flex items-center justify-center">
            <svg viewBox="0 0 200 96" className="h-24 w-full max-w-[220px]" aria-hidden>
              <circle cx="70" cy="48" r="44" className="fill-foreground/10 stroke-foreground/30" />
              <circle cx="130" cy="48" r="44" className="fill-primary/15 stroke-primary/60" />
              <text x="45" y="53" className="fill-muted-foreground text-[13px]" textAnchor="middle">212</text>
              <text x="100" y="54" className="fill-primary text-[16px] font-semibold" textAnchor="middle">15</text>
              <text x="155" y="53" className="fill-muted-foreground text-[13px]" textAnchor="middle">184</text>
            </svg>
          </div>
        </div>

        {/* Privacy */}
        <div className={`flex flex-col gap-6 p-6 ${cardClass}`}>
          <CardText title="Private by default" body="Your data stays yours." />
          <ul className="mt-auto space-y-2.5 text-sm">
            {["Reads only playlists you pick", "Never sold or shared", "Disconnect any time"].map((item) => (
              <li key={item} className="flex items-center gap-2.5">
                <Check className="size-4 shrink-0 text-primary" aria-hidden />
                {item}
              </li>
            ))}
          </ul>
        </div>

        {/* Spotify, wide */}
        <div className={`grid gap-8 p-6 sm:grid-cols-2 sm:items-center lg:col-span-2 ${cardClass}`}>
          <CardText
            title="Lives in Spotify"
            body="Merged playlists are normal Spotify playlists. Reorder, add or remove songs whenever you like."
          />
          <div className="flex flex-wrap gap-2">
            {["Spotify Free", "Spotify Premium", "Editable", "Shareable"].map((tag) => (
              <span
                key={tag}
                className="flex items-center gap-1.5 rounded-full border border-border bg-background px-3 py-1.5 text-sm"
              >
                <Check className="size-3.5 text-primary" aria-hidden />
                {tag}
              </span>
            ))}
          </div>
        </div>
      </div>
    </Section>
  );
}
