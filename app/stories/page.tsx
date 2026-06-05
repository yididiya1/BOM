import type { Metadata } from "next";
import { Button, Section, Kicker, PageHeader } from "@/components/ui";

export const metadata: Metadata = {
  title: "Stories — Black Owned Maine",
  description:
    "Standing On Bidness highlights the people, products, services, and journeys behind Maine's entrepreneurs through short-form video and digital media.",
};

// Placeholder stories — swap with real spotlights as they're produced.
const stories = [
  { name: "The Maker", biz: "Craft & Goods", color: "bg-clay text-paper", quote: "Building something with my hands is how I tell my story." },
  { name: "The Chef", biz: "Food & Hospitality", color: "bg-berry text-paper", quote: "Every plate carries a piece of where I come from." },
  { name: "The Founder", biz: "Tech & Innovation", color: "bg-peach", quote: "Access changes everything. So we build the access." },
  { name: "The Stylist", biz: "Beauty & Care", color: "bg-lilac", quote: "When my clients feel seen, my community grows." },
  { name: "The Grower", biz: "Agriculture", color: "bg-plum text-paper", quote: "Rooted in the land, growing for the future." },
  { name: "The Creative", biz: "Arts & Media", color: "bg-berry text-paper", quote: "Culture is the product. Belonging is the goal." },
];

export default function Stories() {
  return (
    <>
      <PageHeader
        kicker="Standing On Bidness"
        title={
          <>
            The people, products & journeys{" "}
            <span className="text-clay">behind the businesses</span>.
          </>
        }
        intro="A storytelling initiative highlighting Maine's entrepreneurs through short-form video and digital media — because stories have power."
        color="lilac"
      />

      {/* Featured */}
      <Section className="py-16 sm:py-20">
        <div className="grid gap-8 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <div className="group relative flex aspect-video items-center justify-center border-3 border-ink bg-ink text-cream shadow-brutal-lg">
              <div className="absolute inset-0 bg-dots opacity-30" />
              <div className="relative text-center">
                <span className="flex h-20 w-20 items-center justify-center border-3 border-cream bg-clay text-3xl shadow-[6px_6px_0_0_#FBF3E7] transition-transform group-hover:scale-110">
                  ▶
                </span>
                <p className="mt-4 font-display text-xl font-bold">
                  Featured Story
                </p>
                <p className="text-sm text-cream/70">Video coming soon</p>
              </div>
            </div>
          </div>
          <div className="lg:col-span-5">
            <Kicker>This Week</Kicker>
            <h2 className="mt-4 text-3xl font-bold sm:text-4xl">
              Short-form video, real entrepreneurs.
            </h2>
            <p className="mt-4 text-lg font-medium text-ink/80">
              Standing On Bidness brings you face to face with the makers,
              founders, chefs, and creatives shaping Maine&apos;s economy — in
              their own words, on their own terms.
            </p>
            <div className="mt-6 flex flex-wrap gap-4">
              <Button href="/directory" color="clay">
                Find these businesses
              </Button>
              <Button href="/get-involved#nominate" color="paper">
                Nominate a story
              </Button>
            </div>
          </div>
        </div>
      </Section>

      {/* Story grid */}
      <Section className="pb-16 sm:pb-20">
        <div className="mb-10 flex items-end justify-between">
          <div>
            <Kicker>The Series</Kicker>
            <h2 className="mt-4 text-3xl font-bold sm:text-4xl">More stories</h2>
          </div>
        </div>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {stories.map((s) => (
            <div
              key={s.name}
              className="group flex flex-col border-3 border-ink bg-paper shadow-brutal transition-all hover:translate-x-1 hover:translate-y-1 hover:shadow-none"
            >
              <div
                className={`relative flex aspect-[4/3] items-center justify-center border-b-3 border-ink ${s.color}`}
              >
                <span className="font-display text-6xl font-bold opacity-30">
                  {s.name.split(" ").pop()?.charAt(0)}
                </span>
                <span className="absolute bottom-3 right-3 flex h-10 w-10 items-center justify-center border-3 border-ink bg-paper text-ink">
                  ▶
                </span>
              </div>
              <div className="p-5">
                <span className="brutal-tag mb-3 bg-cream text-xs">{s.biz}</span>
                <h3 className="text-xl font-bold">{s.name}</h3>
                <p className="mt-2 font-medium italic text-ink/80">
                  &ldquo;{s.quote}&rdquo;
                </p>
              </div>
            </div>
          ))}
        </div>
      </Section>

      {/* Storytelling projects band */}
      <Section className="pb-20">
        <div className="border-3 border-ink bg-peach p-8 shadow-brutal-lg sm:p-12">
          <Kicker>Community Storytelling</Kicker>
          <div className="mt-5 grid gap-6 md:grid-cols-2">
            <h2 className="text-3xl font-bold sm:text-4xl">
              Storytelling is how we make contributions visible, valued, and
              supported.
            </h2>
            <div className="space-y-4">
              <p className="text-lg font-medium text-ink/80">
                Beyond Standing On Bidness, BOM produces business spotlights and
                community storytelling projects that capture the culture and
                character entrepreneurs bring to Maine.
              </p>
              <Button href="/get-involved#nominate" color="ink">
                Share your story →
              </Button>
            </div>
          </div>
        </div>
      </Section>
    </>
  );
}
