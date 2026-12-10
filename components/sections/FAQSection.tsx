import { Section, SectionHeading, cardClass } from "@/components/sections/SectionHeading";

const faqData = [
  {
    question: "How does SyncTunez work?",
    answer: "Connect Spotify, pick a playlist and invite friends. We compare your libraries and build a playlist from the songs you have in common.",
  },
  {
    question: "Is SyncTunez free?",
    answer: "Your first playlist is free. SyncTunez Premium unlocks unlimited collaborative playlists with friends and family.",
  },
  {
    question: "Do I need Spotify Premium?",
    answer: "No, any Spotify account works. A few features work better with Premium because of Spotify's API limits.",
  },
  {
    question: "Is my music data safe?",
    answer: "We only access playlists you choose, sign in through Spotify's secure OAuth, and never sell or share your data.",
  },
  {
    question: "What about other music services?",
    answer: "Spotify only for now. Apple Music and YouTube Music support are on the roadmap.",
  },
  {
    question: "Can I edit playlists afterwards?",
    answer: "Yes. They're normal Spotify playlists, so you can add, remove or reorder songs as usual.",
  },
];

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqData.map((item) => ({
    "@type": "Question",
    name: item.question,
    acceptedAnswer: { "@type": "Answer", text: item.answer },
  })),
};

export function FAQSection() {
  return (
    <Section id="faq">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
      <SectionHeading eyebrow="FAQ" title="Common questions." />

      <dl className={`grid overflow-hidden sm:grid-cols-2 ${cardClass}`}>
        {faqData.map((item) => (
          <div
            key={item.question}
            className="border-border p-6 [&:not(:last-child)]:border-b sm:[&:nth-last-child(2)]:border-b-0 sm:odd:border-r"
          >
            <dt className="font-semibold tracking-tight">{item.question}</dt>
            <dd className="mt-1.5 text-sm leading-relaxed text-muted-foreground">{item.answer}</dd>
          </div>
        ))}
      </dl>

      <p className="mt-6 text-sm text-muted-foreground">
        Still have a question?{" "}
        <a href="/contact" className="font-medium text-primary hover:underline">
          Get in touch
        </a>
      </p>
    </Section>
  );
}
