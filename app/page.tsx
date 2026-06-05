import Link from "next/link";
import { Button, Section, Kicker, Tag } from "@/components/ui";
import Marquee from "@/components/Marquee";

const pillars = [
  {
    title: "Visibility & Storytelling",
    color: "bg-clay text-paper",
    body: "Stories have power. We elevate the people, cultures, and businesses shaping Maine's future through digital media, spotlights, and our statewide directory.",
    items: ["Maine Business Directory", "Standing On Bidness", "Business Spotlights"],
    href: "/programs#visibility",
    icon: "✶",
  },
  {
    title: "Innovation & Access",
    color: "bg-peach text-ink",
    body: "Entrepreneurs need access to tools, technology, and innovation ecosystems. We bridge those gaps through cohorts, workshops, and technical assistance.",
    items: ["MTI Tech Cohort", "Innovation Workshops", "Tech Readiness Support"],
    href: "/programs#innovation",
    icon: "◆",
  },
  {
    title: "Capital & Sustainability",
    color: "bg-plum text-paper",
    body: "Sustainable businesses require sustainable resources. We expand access to funding, financial readiness, and long-term growth strategies.",
    items: ["Funding Navigation", "Capital Readiness", "Community Grantmaking"],
    href: "/programs#capital",
    icon: "▲",
  },
];

const initiatives = [
  {
    name: "Maine Business Directory",
    desc: "A growing statewide platform connecting entrepreneurs with customers, partners, and opportunities.",
    tag: "Directory",
    color: "bg-peach",
    href: "/directory",
  },
  {
    name: "Standing On Bidness",
    desc: "Short-form video and digital media spotlighting the people, products, and journeys behind Maine's entrepreneurs.",
    tag: "Storytelling",
    color: "bg-lilac",
    href: "/stories",
  },
  {
    name: "MTI Tech Cohort",
    desc: "Helping entrepreneurs adopt technology, strengthen digital skills, and explore innovation pathways.",
    tag: "Innovation",
    color: "bg-peach",
    href: "/programs#innovation",
  },
  {
    name: "AmeriCorps Incubator",
    desc: "An emerging initiative supporting community-rooted leaders building sustainable solutions for Maine's future.",
    tag: "Community",
    color: "bg-berry",
    href: "/programs",
  },
];

const values = [
  "Belonging",
  "Cultural Identity",
  "Economic Justice",
  "Community Trust",
  "Equity Through Action",
];

export default function Home() {
  return (
    <>
      {/* ---------- HERO ---------- */}
      <Section className="relative overflow-hidden bg-dots pt-14 pb-16 sm:pt-20">
        <div className="grid items-center gap-10 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <Kicker>Portland, Maine · Est. 2020</Kicker>
            <h1 className="mt-5 text-5xl font-bold leading-[0.95] sm:text-6xl md:text-7xl">
              We connect{" "}
              <span className="text-clay">entrepreneurs</span>,{" "}
              <span className="text-plum">communities</span>,{" "}
              <span className="text-berry">stories</span> &{" "}
              <span className="marker">opportunities</span> across Maine.
            </h1>
            <p className="mt-6 max-w-xl text-lg font-medium text-ink/80">
              Black Owned Maine works at the intersection of entrepreneurship,
              culture, and economic justice — increasing visibility, expanding
              access, and strengthening pathways to growth.
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              <Button href="/directory" color="clay">
                Explore the Directory
              </Button>
              <Button href="/stories" color="paper">
                Watch the Stories
              </Button>
            </div>
          </div>

          {/* Stacked stat cards */}
          <div className="lg:col-span-5">
            <div className="grid grid-cols-2 gap-4">
              <div className="border-3 border-ink bg-peach p-5 shadow-brutal">
                <p className="font-display text-4xl font-bold">2020</p>
                <p className="mt-1 text-sm font-bold uppercase tracking-wide">
                  Founded in response to real barriers
                </p>
              </div>
              <div className="mt-6 border-3 border-ink bg-plum p-5 text-paper shadow-brutal">
                <p className="font-display text-4xl font-bold">Statewide</p>
                <p className="mt-1 text-sm font-bold uppercase tracking-wide">
                  A connector across all of Maine
                </p>
              </div>
              <div className="-mt-2 border-3 border-ink bg-berry p-5 text-paper shadow-brutal">
                <p className="font-display text-4xl font-bold">5</p>
                <p className="mt-1 text-sm font-bold uppercase tracking-wide">
                  Core values guiding our work
                </p>
              </div>
              <div className="mt-4 border-3 border-ink bg-clay p-5 text-paper shadow-brutal">
                <p className="font-display text-4xl font-bold">1 Goal</p>
                <p className="mt-1 text-sm font-bold uppercase tracking-wide">
                  An inclusive, resilient economy
                </p>
              </div>
            </div>
          </div>
        </div>
      </Section>

      {/* ---------- MARQUEE ---------- */}
      <Marquee
        className="bg-berry text-cream"
        items={[
          "Visibility",
          "Innovation",
          "Community-Led Growth",
          "Storytelling",
          "Belonging",
          "Economic Justice",
        ]}
      />

      {/* ---------- MISSION ---------- */}
      <Section className="py-16 sm:py-20">
        <div className="border-3 border-ink bg-ink p-8 text-cream shadow-brutal-lg sm:p-12">
          <Kicker>Our Mission</Kicker>
          <p className="mt-5 font-display text-2xl font-bold leading-snug sm:text-4xl">
            To connect the entrepreneur ecosystem by increasing{" "}
            <span className="text-clay">visibility</span>, expanding{" "}
            <span className="text-lilac">access to opportunity</span>, and
            strengthening <span className="text-peach">pathways to growth</span>{" "}
            for entrepreneurs across Maine.
          </p>
        </div>
      </Section>

      {/* ---------- WHAT WE DO ---------- */}
      <Section className="pb-16 sm:pb-20">
        <div className="mb-10 flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <Kicker>What We Do</Kicker>
            <h2 className="mt-4 text-4xl font-bold sm:text-5xl">
              Three ways we build the ecosystem
            </h2>
          </div>
          <Link
            href="/programs"
            className="font-bold uppercase tracking-wide underline decoration-clay decoration-4 underline-offset-4 hover:text-clay"
          >
            See all programs →
          </Link>
        </div>

        <div className="grid gap-6 md:grid-cols-3">
          {pillars.map((p) => (
            <Link
              key={p.title}
              href={p.href}
              className="group flex flex-col border-3 border-ink bg-paper shadow-brutal transition-all hover:translate-x-1 hover:translate-y-1 hover:shadow-none"
            >
              <div
                className={`flex items-center justify-between border-b-3 border-ink ${p.color} px-5 py-4`}
              >
                <h3 className="text-xl font-bold">{p.title}</h3>
                <span className="text-2xl">{p.icon}</span>
              </div>
              <div className="flex flex-1 flex-col p-5">
                <p className="font-medium text-ink/80">{p.body}</p>
                <ul className="mt-5 space-y-2">
                  {p.items.map((it) => (
                    <li key={it} className="flex items-center gap-2 text-sm font-bold">
                      <span className="text-clay">▸</span> {it}
                    </li>
                  ))}
                </ul>
                <span className="mt-5 font-bold uppercase tracking-wide group-hover:underline">
                  Learn more →
                </span>
              </div>
            </Link>
          ))}
        </div>
      </Section>

      {/* ---------- INITIATIVES ---------- */}
      <Section className="pb-16 sm:pb-20">
        <Kicker>Current Initiatives</Kicker>
        <h2 className="mt-4 text-4xl font-bold sm:text-5xl">
          Programs in motion right now
        </h2>
        <div className="mt-10 grid gap-6 sm:grid-cols-2">
          {initiatives.map((ini) => (
            <Link
              key={ini.name}
              href={ini.href}
              className="group flex items-start gap-5 border-3 border-ink bg-paper p-6 shadow-brutal transition-all hover:translate-x-1 hover:translate-y-1 hover:shadow-none"
            >
              <span
                className={`mt-1 flex h-14 w-14 shrink-0 items-center justify-center border-3 border-ink ${ini.color} font-display text-2xl font-bold`}
              >
                {ini.name.charAt(0)}
              </span>
              <div>
                <span className="brutal-tag mb-2 bg-cream text-xs">{ini.tag}</span>
                <h3 className="text-xl font-bold group-hover:underline">
                  {ini.name}
                </h3>
                <p className="mt-1 text-sm font-medium text-ink/80">
                  {ini.desc}
                </p>
              </div>
            </Link>
          ))}
        </div>
      </Section>

      {/* ---------- VALUES ---------- */}
      <Section className="pb-16 sm:pb-20">
        <div className="border-3 border-ink bg-lilac p-8 shadow-brutal-lg sm:p-12">
          <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-center">
            <div>
              <Kicker>Our Approach</Kicker>
              <h2 className="mt-4 max-w-md text-3xl font-bold sm:text-4xl">
                Everything we do is guided by five core values.
              </h2>
            </div>
            <p className="max-w-sm font-medium text-ink/80">
              Strong communities are built when entrepreneurs have the
              opportunity to thrive, tell their stories, and contribute fully to
              the places they call home.
            </p>
          </div>
          <div className="mt-8 flex flex-wrap gap-3">
            {values.map((v, i) => (
              <span
                key={v}
                className="border-3 border-ink bg-paper px-4 py-2 text-base font-bold shadow-brutal-sm"
                style={{ transform: `rotate(${(i % 2 === 0 ? -1 : 1) * 1.5}deg)` }}
              >
                {v}
              </span>
            ))}
          </div>
        </div>
      </Section>

      {/* ---------- WHY IT MATTERS ---------- */}
      <Section className="pb-20">
        <div className="grid items-center gap-8 md:grid-cols-2">
          <div className="border-3 border-ink bg-peach p-8 shadow-brutal sm:p-10">
            <Kicker>Why It Matters</Kicker>
            <p className="mt-5 font-display text-2xl font-bold leading-snug sm:text-3xl">
              Entrepreneurs are more than business owners — they are community
              builders, storytellers, innovators, and culture bearers.
            </p>
          </div>
          <div className="space-y-5">
            <p className="text-lg font-medium text-ink/80">
              Across Maine, entrepreneurs contribute to the character, identity,
              and economic vitality of their communities. Through storytelling,
              partnership, and opportunity-building, BOM helps ensure these
              contributions are visible, valued, and supported.
            </p>
            <div className="flex flex-wrap gap-3">
              <Tag color="clay">Visible</Tag>
              <Tag color="plum">Valued</Tag>
              <Tag color="berry">Supported</Tag>
            </div>
            <Button href="/get-involved" color="ink">
              Join the movement →
            </Button>
          </div>
        </div>
      </Section>
    </>
  );
}
