import type { Metadata } from "next";
import { Button, Section, Kicker, PageHeader } from "@/components/ui";

export const metadata: Metadata = {
  title: "What We Do — Black Owned Maine",
  description:
    "BOM builds the entrepreneur ecosystem through Visibility & Storytelling, Innovation & Access, and Capital & Sustainability.",
};

const areas = [
  {
    id: "visibility",
    icon: "✶",
    color: "bg-clay text-paper",
    title: "Visibility & Storytelling",
    lede: "We believe stories have power. Through digital media, entrepreneur spotlights, video storytelling, and our statewide business directory, BOM helps elevate the people, cultures, and businesses shaping Maine's future.",
    programs: [
      "Maine Business Directory",
      "Standing On Bidness Storytelling Series",
      "Business Spotlights",
      "Community Storytelling Projects",
    ],
  },
  {
    id: "innovation",
    icon: "◆",
    color: "bg-peach text-ink",
    title: "Innovation & Access",
    lede: "Entrepreneurs cannot fully participate in the future economy without access to tools, technology, and innovation ecosystems. BOM helps bridge these gaps through cohorts, workshops, technical assistance, and strategic partnerships.",
    programs: [
      "MTI Tech Adoption Cohort",
      "Innovation Workshops",
      "Technology Readiness Support",
      "Entrepreneur Learning Opportunities",
    ],
  },
  {
    id: "capital",
    icon: "▲",
    color: "bg-plum text-paper",
    title: "Capital & Sustainability",
    lede: "Sustainable businesses require sustainable resources. BOM works to expand access to funding opportunities, financial readiness, and long-term business growth strategies.",
    programs: [
      "Funding Navigation",
      "Capital Readiness Support",
      "Community-Led Grantmaking Initiatives",
      "Strategic Partnerships",
    ],
  },
];

export default function Programs() {
  return (
    <>
      <PageHeader
        kicker="What We Do"
        title={
          <>
            We build the ecosystem in{" "}
            <span className="text-plum">three</span> connected ways.
          </>
        }
        intro="From visibility to innovation to capital, our programs meet entrepreneurs where they are and open pathways to where they're going."
        color="peach"
      />

      {/* Jump nav */}
      <Section className="py-8">
        <div className="flex flex-wrap gap-3">
          {areas.map((a) => (
            <a
              key={a.id}
              href={`#${a.id}`}
              className="border-3 border-ink bg-paper px-4 py-2 text-sm font-bold uppercase tracking-wide shadow-brutal-sm transition-all hover:translate-x-0.5 hover:translate-y-0.5 hover:shadow-none"
            >
              {a.title}
            </a>
          ))}
        </div>
      </Section>

      {/* Areas */}
      {areas.map((a, idx) => (
        <Section key={a.id} id={a.id} className="pb-16 sm:pb-20">
          <div className="grid gap-8 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <div className={`border-3 border-ink ${a.color} p-8 shadow-brutal-lg`}>
                <div className="flex items-center justify-between">
                  <span className="font-display text-6xl font-bold opacity-60">
                    0{idx + 1}
                  </span>
                  <span className="text-5xl">{a.icon}</span>
                </div>
                <h2 className="mt-4 text-3xl font-bold sm:text-4xl">{a.title}</h2>
                <p className="mt-4 font-medium opacity-95">{a.lede}</p>
              </div>
            </div>
            <div className="lg:col-span-7">
              <Kicker>Programs Include</Kicker>
              <div className="mt-5 grid gap-4 sm:grid-cols-2">
                {a.programs.map((p) => (
                  <div
                    key={p}
                    className="flex items-center gap-3 border-3 border-ink bg-paper p-5 shadow-brutal"
                  >
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center border-3 border-ink bg-peach font-bold">
                      ▸
                    </span>
                    <span className="font-bold">{p}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </Section>
      ))}

      {/* CTA */}
      <Section className="pb-20">
        <div className="flex flex-col items-start justify-between gap-6 border-3 border-ink bg-ink p-8 text-cream shadow-brutal-lg sm:p-12 md:flex-row md:items-center">
          <div>
            <h2 className="text-3xl font-bold sm:text-4xl">
              Curious whether a program is right for you?
            </h2>
            <p className="mt-2 font-medium text-cream/80">
              Reach out — we&apos;ll help you find the right pathway.
            </p>
          </div>
          <Button href="/get-involved" color="clay">
            Connect with us →
          </Button>
        </div>
      </Section>
    </>
  );
}
