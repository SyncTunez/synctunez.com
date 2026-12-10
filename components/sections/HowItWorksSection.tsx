import { Check, Copy, Music2 } from "lucide-react";
import { Section, SectionHeading, cardClass } from "@/components/sections/SectionHeading";

function ConnectPreview() {
  return (
    <div className="flex items-center gap-3 rounded-xl border border-border bg-background p-3">
      <span className="flex size-9 items-center justify-center rounded-full bg-foreground text-background">
        <Music2 className="size-4" />
      </span>
      <div className="min-w-0 flex-1">
        <p className="text-sm font-medium">Spotify</p>
        <p className="text-xs text-muted-foreground">jack.music</p>
      </div>
      <span className="flex items-center gap-1 rounded-full bg-primary/10 px-2.5 py-1 text-xs font-medium text-primary">
        <Check className="size-3" /> Connected
      </span>
    </div>
  );
}

function InvitePreview() {
  return (
    <div className="flex items-center gap-2 rounded-xl border border-border bg-background p-1.5 pl-3">
      <span className="flex-1 truncate text-sm text-muted-foreground">synctunez.com/i/7Kq2xd</span>
      <span className="flex items-center gap-1.5 rounded-lg bg-foreground px-3 py-1.5 text-xs font-medium text-background">
        <Copy className="size-3" /> Copy
      </span>
    </div>
  );
}

function SavedPreview() {
  return (
    <div className="flex items-center gap-3 rounded-xl border border-border bg-background p-3">
      <span className="grid size-9 grid-cols-2 overflow-hidden rounded-md">
        <span className="bg-primary" />
        <span className="bg-foreground/80" />
        <span className="bg-foreground/30" />
        <span className="bg-primary/60" />
      </span>
      <div className="min-w-0 flex-1">
        <p className="truncate text-sm font-medium">Jack + Talisha</p>
        <p className="text-xs text-muted-foreground">Saved to your library</p>
      </div>
      <Check className="size-4 text-primary" />
    </div>
  );
}

const steps = [
  {
    title: "Connect Spotify",
    body: "Sign in and link your account. We only read the playlists you choose.",
    preview: <ConnectPreview />,
  },
  {
    title: "Invite your friends",
    body: "Pick a playlist that represents you, then share a link or QR code.",
    preview: <InvitePreview />,
  },
  {
    title: "Play the shared mix",
    body: "We find the overlap and save a new playlist straight to Spotify.",
    preview: <SavedPreview />,
  },
];

export function HowItWorksSection() {
  return (
    <Section id="how-it-works" tone="muted">
      <SectionHeading eyebrow="How it works" title="Three steps, about two minutes." />

      <ol className="grid gap-4 md:grid-cols-3">
        {steps.map((step, i) => (
          <li key={step.title} className={`flex flex-col p-6 ${cardClass}`}>
            <span className="flex size-7 items-center justify-center rounded-full bg-primary text-sm font-semibold text-primary-foreground">
              {i + 1}
            </span>
            <h3 className="mt-4 text-lg font-semibold tracking-tight">{step.title}</h3>
            <p className="mt-1.5 text-muted-foreground">{step.body}</p>
            <div className="mt-6 pt-2 md:mt-auto">{step.preview}</div>
          </li>
        ))}
      </ol>
    </Section>
  );
}
