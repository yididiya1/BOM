import type { Metadata } from "next";
import { Button, Section, Kicker, PageHeader } from "@/components/ui";

export const metadata: Metadata = {
  title: "About — Black Owned Maine",
  description:
    "Black Owned Maine is a Portland-based nonprofit working at the intersection of entrepreneurship, culture, and economic justice.",
};

const timeline = [
  {
    year: "2020",
    title: "Founded",
    body: "BOM emerged in response to longstanding barriers facing Black-owned businesses and entrepreneurs.",
    color: "bg-clay text-paper",
  },
  {
    year: "Since",
    title: "Statewide Connector",
    body: "The organization evolved into a statewide connector, storyteller, and ecosystem builder.",
    color: "bg-plum text-paper",
  },
  {
    year: "Today",
    title: "Platform & Catalyst",
    body: "BOM amplifies entrepreneur stories, fosters connections, and helps shape a more inclusive, resilient economy.",
    color: "bg-berry text-paper",
  },
];

const values = [
  { name: "Belonging", desc: "Everyone deserves a place where they feel they belong.", color: "bg-clay text-paper" },
  { name: "Cultural Identity", desc: "Culture is a source of strength, pride, and connection.", color: "bg-peach" },
  { name: "Economic Justice", desc: "Opportunity should be equitable and within reach.", color: "bg-plum text-paper" },
  { name: "Community Trust", desc: "We build relationships rooted in honesty and care.", color: "bg-peach" },
  { name: "Equity Through Action", desc: "We turn values into tangible, lasting change.", color: "bg-berry text-paper" },
];

export default function About() {
  return (
    <>
      <PageHeader
        kicker="About Us"
        title={
          <>
            A statewide connector for Maine&apos;s{" "}
            <span className="text-clay">entrepreneur ecosystem</span>.
          </>
        }
        intro="Black Owned Maine (BOM) is a nonprofit based in Portland, Maine, working at the intersection of entrepreneurship, culture, and economic justice."
        color="clay"
      />

      {/* Story */}
      <Section className="py-16 sm:py-20">
        <div className="grid gap-10 lg:grid-cols-2">
          <div>
            <Kicker>Our Story</Kicker>
            <h2 className="mt-4 text-3xl font-bold sm:text-4xl">
              Born from barriers, built for belonging.
            </h2>
            <div className="mt-6 space-y-4 text-lg font-medium text-ink/80">
              <p>
                Founded in 2020, BOM emerged in response to longstanding
                barriers facing Black-owned businesses and entrepreneurs.
              </p>
              <p>
                Since then, the organization has evolved into a statewide
                connector, storyteller, and ecosystem builder that supports
                entrepreneurs through advising, storytelling, innovation, and
                community partnerships.
              </p>
              <p>
                Today, BOM serves as both a platform and a catalyst — amplifying
                entrepreneur stories, fostering meaningful connections, and
                helping shape a more inclusive and resilient economy across
                Maine.
              </p>
            </div>
          </div>

          {/* Vision card */}
          <div className="flex flex-col gap-6">
            <div className="border-3 border-ink bg-ink p-8 text-cream shadow-brutal-lg">
              <Kicker>Our Vision</Kicker>
              <p className="mt-5 font-display text-2xl font-bold leading-snug">
                A Maine where every entrepreneur has equitable access to
                opportunity, visibility, and support — rooted in{" "}
                <span className="text-clay">belonging</span>,{" "}
                <span className="text-lilac">resilience</span>, and{" "}
                <span className="text-peach">cultural pride</span>.
              </p>
            </div>
            <div className="border-3 border-ink bg-lilac p-6 shadow-brutal">
              <p className="text-lg font-bold">
                &ldquo;BOM connects entrepreneurs, communities, stories, and
                opportunities across Maine.&rdquo;
              </p>
            </div>
          </div>
        </div>
      </Section>

      {/* Timeline */}
      <Section className="pb-16 sm:pb-20">
        <Kicker>Our Evolution</Kicker>
        <h2 className="mt-4 text-3xl font-bold sm:text-4xl">From 2020 to today</h2>
        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {timeline.map((t) => (
            <div
              key={t.title}
              className={`border-3 border-ink ${t.color} p-6 shadow-brutal`}
            >
              <p className="font-display text-5xl font-bold">{t.year}</p>
              <h3 className="mt-3 text-xl font-bold">{t.title}</h3>
              <p className="mt-2 font-medium opacity-90">{t.body}</p>
            </div>
          ))}
        </div>
      </Section>

      {/* Values */}
      <Section className="pb-16 sm:pb-20">
        <Kicker>Our Values</Kicker>
        <h2 className="mt-4 text-3xl font-bold sm:text-4xl">
          Five values guide everything
        </h2>
        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {values.map((v, i) => (
            <div
              key={v.name}
              className={`border-3 border-ink ${v.color} p-6 shadow-brutal`}
            >
              <span className="font-display text-3xl font-bold opacity-40">
                0{i + 1}
              </span>
              <h3 className="mt-2 text-2xl font-bold">{v.name}</h3>
              <p className="mt-2 font-medium opacity-90">{v.desc}</p>
            </div>
          ))}
        </div>
      </Section>

      {/* CTA */}
      <Section className="pb-20">
        <div className="flex flex-col items-start justify-between gap-6 border-3 border-ink bg-plum p-8 text-paper shadow-brutal-lg sm:p-12 md:flex-row md:items-center">
          <h2 className="max-w-lg text-3xl font-bold sm:text-4xl">
            Want to be part of the ecosystem we&apos;re building?
          </h2>
          <Button href="/get-involved" color="clay">
            Get Involved →
          </Button>
        </div>
      </Section>
    </>
  );
}
