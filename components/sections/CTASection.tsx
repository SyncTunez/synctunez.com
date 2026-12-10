import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Section } from "@/components/sections/SectionHeading";

export function CTASection() {
  return (
    <Section tone="primary" className="flex flex-col items-start justify-between gap-8 lg:flex-row lg:items-center">
      <div className="max-w-2xl">
        <h2 className="text-3xl font-semibold tracking-[-0.03em] sm:text-[2.75rem] sm:leading-[1.1]">
          Your next group playlist is two minutes away.
        </h2>
        <p className="mt-4 text-lg text-primary-foreground/75">
          Connect Spotify, invite a friend and hear what you have in common.
        </p>
      </div>
      <Button
        asChild
        size="lg"
        className="h-12 shrink-0 rounded-full bg-primary-foreground px-6 text-base text-primary hover:bg-primary-foreground/90"
      >
        <Link href="/onboarding">
          Get started free
          <ArrowRight className="size-4" />
        </Link>
      </Button>
    </Section>
  );
}
