import Link from "next/link";
import { ArrowRight, Check } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cardClass } from "@/components/sections/SectionHeading";
import { cn } from "@/lib/utils";

type Track = { title: string; artist: string; shared?: boolean };

const jack: Track[] = [
  { title: "Miss Me Too", artist: "Griff", shared: true },
  { title: "Motion Sickness", artist: "Phoebe Bridgers" },
  { title: "Betty", artist: "Taylor Swift", shared: true },
  { title: "Islands in the Stream", artist: "Dolly Parton", shared: true },
  { title: "Kyoto", artist: "Phoebe Bridgers" },
  { title: "Girlfriend", artist: "Hemlocke Springs", shared: true },
  { title: "Chaise Longue", artist: "Wet Leg", shared: true },
];

const talisha: Track[] = [
  { title: "Betty", artist: "Taylor Swift", shared: true },
  { title: "Dreams", artist: "Fleetwood Mac" },
  { title: "Chaise Longue", artist: "Wet Leg", shared: true },
  { title: "Miss Me Too", artist: "Griff", shared: true },
  { title: "Pink Pony Club", artist: "Chappell Roan" },
  { title: "Girlfriend", artist: "Hemlocke Springs", shared: true },
  { title: "Islands in the Stream", artist: "Dolly Parton", shared: true },
];

const synced = [
  { title: "Miss Me Too", artist: "Griff", duration: "3:24" },
  { title: "Betty", artist: "Taylor Swift", duration: "4:54" },
  { title: "Islands in the Stream", artist: "Dolly Parton", duration: "4:09" },
  { title: "Girlfriend", artist: "Hemlocke Springs", duration: "2:51" },
  { title: "Chaise Longue", artist: "Wet Leg", duration: "3:16" },
];

function ColumnLabel({ children }: { children: React.ReactNode }) {
  return (
    <p className="text-xs font-medium uppercase tracking-wider text-muted-foreground">{children}</p>
  );
}

function Library({
  owner,
  initial,
  tracks,
  avatarClass,
}: {
  owner: string;
  initial: string;
  tracks: Track[];
  avatarClass: string;
}) {
  return (
    <div className="hidden p-6 lg:block">
      <div className="flex items-center gap-2.5">
        <span
          className={cn(
            "flex size-6 items-center justify-center rounded-full text-[11px] font-semibold",
            avatarClass
          )}
        >
          {initial}
        </span>
        <ColumnLabel>{owner}&apos;s library</ColumnLabel>
      </div>
      <ul className="mt-5 space-y-3">
        {tracks.map((t) => (
          <li key={t.title} className="flex items-center gap-2.5 text-sm">
            {t.shared ? (
              <Check className="size-4 shrink-0 text-primary" strokeWidth={2.5} aria-label="In both libraries" />
            ) : (
              <span className="size-4 shrink-0" aria-hidden />
            )}
            <span className={cn("min-w-0 truncate", !t.shared && "text-muted-foreground/60")}>
              <span className={t.shared ? "font-medium" : ""}>{t.title}</span>
              <span className={t.shared ? "text-muted-foreground" : ""}> · {t.artist}</span>
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}

function FlowArrow({ className }: { className: string }) {
  return (
    <span
      className={cn(
        "absolute top-1/2 z-10 hidden size-8 -translate-y-1/2 items-center justify-center rounded-full border border-border bg-card shadow-sm lg:flex",
        className
      )}
      aria-hidden
    >
      <ArrowRight className="size-4 text-muted-foreground" />
    </span>
  );
}

export function HeroSection() {
  return (
    <section id="hero" className="mx-auto w-full max-w-6xl px-6 pt-16 pb-20 lg:px-10 lg:pt-24 lg:pb-24">
      <div className="animate-rise mx-auto max-w-3xl text-center">
        <span className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-3 py-1 text-sm text-muted-foreground">
          <span className="size-1.5 rounded-full bg-primary" />
          Shared playlists for Spotify
        </span>
        <h1 className="mt-6 text-5xl font-semibold leading-[1.02] tracking-[-0.04em] sm:text-6xl lg:text-7xl">
          Stop skipping. <span className="text-primary">Start syncing.</span>
        </h1>
        <p className="mx-auto mt-6 max-w-xl text-lg leading-relaxed text-muted-foreground">
          SyncTunez compares your Spotify library with your friends&apos; and builds one playlist
          from the songs you all already love.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <Button asChild size="lg" className="h-12 rounded-full px-6 text-base">
            <Link href="/onboarding">
              Import your first playlist
              <ArrowRight className="size-4" />
            </Link>
          </Button>
          <Button asChild size="lg" variant="outline" className="h-12 rounded-full px-6 text-base">
            <a href="#how-it-works">How it works</a>
          </Button>
        </div>
        <ul className="mt-6 flex flex-wrap justify-center gap-x-6 gap-y-2 text-sm text-muted-foreground">
          {["Free first playlist", "Free or Premium Spotify", "No credit card"].map((item) => (
            <li key={item} className="flex items-center gap-2">
              <Check className="size-4 text-primary" aria-hidden />
              {item}
            </li>
          ))}
        </ul>
      </div>

      {/* Product: two libraries in, one synced playlist out */}
      <div
        className={cn(
          "animate-rise mt-14 grid shadow-2xl shadow-black/[0.06] [animation-delay:150ms] lg:grid-cols-[1fr_1.15fr_1fr] dark:shadow-black/40",
          cardClass
        )}
      >
        <Library owner="Jack" initial="J" tracks={jack} avatarClass="bg-foreground text-background" />

        <div className="relative rounded-2xl bg-primary/[0.04] p-6 lg:rounded-none lg:border-x lg:border-border">
          <FlowArrow className="-left-4" />
          <FlowArrow className="-right-4 rotate-180" />

          <div className="flex items-start justify-between gap-4">
            <div>
              <ColumnLabel>Synced playlist</ColumnLabel>
              <p className="mt-1.5 text-lg font-semibold tracking-tight">Jack + Talisha</p>
              <p className="text-sm text-muted-foreground">Songs in both libraries</p>
            </div>
            <div className="text-right">
              <p className="text-3xl font-semibold leading-none tracking-tight tabular-nums text-primary">
                85%
              </p>
              <p className="mt-1 text-xs text-muted-foreground">taste match</p>
            </div>
          </div>

          <ol className="mt-5 space-y-1">
            {synced.map((t, i) => (
              <li
                key={t.title}
                className="grid grid-cols-[1.25rem_1fr_auto] items-center gap-3 rounded-lg bg-card px-3 py-2 text-sm shadow-[0_0_0_1px_var(--border)]"
              >
                <span className="tabular-nums text-muted-foreground">{i + 1}</span>
                <span className="min-w-0 truncate">
                  <span className="font-medium">{t.title}</span>
                  <span className="text-muted-foreground"> · {t.artist}</span>
                </span>
                <span className="tabular-nums text-muted-foreground">{t.duration}</span>
              </li>
            ))}
          </ol>
          <p className="mt-3 text-center text-xs text-muted-foreground">+ 10 more · 52 min total</p>
        </div>

        <Library owner="Talisha" initial="T" tracks={talisha} avatarClass="bg-primary text-primary-foreground" />
      </div>
    </section>
  );
}
