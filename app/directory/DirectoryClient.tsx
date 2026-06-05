"use client";

import { useMemo, useState } from "react";
import { Button, Section, Kicker } from "@/components/ui";

type Biz = {
  name: string;
  category: string;
  city: string;
  desc: string;
  color: string;
};

// Placeholder listings — replace with real directory data / CMS feed.
const BUSINESSES: Biz[] = [
  { name: "Pine & Ember", category: "Food & Drink", city: "Portland", desc: "Wood-fired café and community gathering spot.", color: "bg-clay text-paper" },
  { name: "Casco Threads", category: "Retail", city: "Portland", desc: "Locally made apparel celebrating Maine culture.", color: "bg-berry text-paper" },
  { name: "Northbound Tech", category: "Technology", city: "Bangor", desc: "Web and app studio for small businesses.", color: "bg-peach" },
  { name: "Rootwork Wellness", category: "Health & Beauty", city: "Lewiston", desc: "Holistic care, hair, and skincare studio.", color: "bg-lilac" },
  { name: "Harborlight Catering", category: "Food & Drink", city: "Bar Harbor", desc: "Event catering with global, local flavor.", color: "bg-plum text-paper" },
  { name: "Dirigo Design Co.", category: "Creative", city: "Portland", desc: "Brand and graphic design for mission-driven orgs.", color: "bg-clay text-paper" },
  { name: "Kennebec Greens", category: "Agriculture", city: "Augusta", desc: "Small-farm produce and community CSA boxes.", color: "bg-berry text-paper" },
  { name: "Aroostook Audio", category: "Creative", city: "Presque Isle", desc: "Recording studio and music production.", color: "bg-peach" },
  { name: "Bayside Bookkeeping", category: "Professional", city: "Portland", desc: "Financial readiness for growing businesses.", color: "bg-lilac" },
];

const CATEGORIES = [
  "All",
  "Food & Drink",
  "Retail",
  "Technology",
  "Health & Beauty",
  "Creative",
  "Agriculture",
  "Professional",
];

export default function DirectoryClient() {
  const [query, setQuery] = useState("");
  const [cat, setCat] = useState("All");

  const filtered = useMemo(() => {
    return BUSINESSES.filter((b) => {
      const matchCat = cat === "All" || b.category === cat;
      const q = query.toLowerCase();
      const matchQuery =
        !q ||
        b.name.toLowerCase().includes(q) ||
        b.city.toLowerCase().includes(q) ||
        b.desc.toLowerCase().includes(q);
      return matchCat && matchQuery;
    });
  }, [query, cat]);

  return (
    <>
      {/* Header */}
      <div className="border-b-3 border-ink bg-plum bg-dots text-paper">
        <div className="mx-auto max-w-6xl px-5 py-14 sm:px-8 sm:py-20">
          <span className="kicker">Maine Business Directory</span>
          <h1 className="mt-5 max-w-3xl text-4xl font-bold leading-[1.02] sm:text-6xl">
            Find & support entrepreneurs across Maine.
          </h1>
          <p className="mt-6 max-w-2xl text-lg font-medium text-paper/90">
            A growing statewide platform connecting entrepreneurs with
            customers, partners, and opportunities.
          </p>
        </div>
      </div>

      {/* Search + filters */}
      <Section className="py-10">
        <div className="border-3 border-ink bg-paper p-5 shadow-brutal sm:p-6">
          <label className="block">
            <span className="text-sm font-extrabold uppercase tracking-[0.2em]">
              Search
            </span>
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search by name, city, or keyword…"
              className="mt-2 w-full border-3 border-ink bg-cream px-4 py-3 text-base font-medium outline-none focus:bg-lilac focus:placeholder:text-ink/60"
            />
          </label>

          <div className="mt-5 flex flex-wrap gap-2">
            {CATEGORIES.map((c) => (
              <button
                key={c}
                onClick={() => setCat(c)}
                className={`border-3 border-ink px-3 py-2 text-sm font-bold uppercase tracking-wide transition-all ${
                  cat === c
                    ? "bg-ink text-cream"
                    : "bg-paper hover:bg-peach"
                }`}
              >
                {c}
              </button>
            ))}
          </div>
        </div>

        <p className="mt-4 font-bold">
          {filtered.length} {filtered.length === 1 ? "business" : "businesses"}{" "}
          {cat !== "All" && `in ${cat}`}
        </p>
      </Section>

      {/* Results */}
      <Section className="pb-16">
        {filtered.length > 0 ? (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {filtered.map((b) => (
              <div
                key={b.name}
                className="flex flex-col border-3 border-ink bg-paper shadow-brutal transition-all hover:translate-x-1 hover:translate-y-1 hover:shadow-none"
              >
                <div
                  className={`flex items-center justify-between border-b-3 border-ink ${b.color} px-5 py-4`}
                >
                  <span className="font-display text-3xl font-bold opacity-50">
                    {b.name.charAt(0)}
                  </span>
                  <span className="text-sm font-bold uppercase tracking-wide">
                    {b.city}
                  </span>
                </div>
                <div className="flex flex-1 flex-col p-5">
                  <span className="brutal-tag mb-3 self-start bg-cream text-xs">
                    {b.category}
                  </span>
                  <h3 className="text-xl font-bold">{b.name}</h3>
                  <p className="mt-2 flex-1 font-medium text-ink/80">{b.desc}</p>
                  <button className="mt-4 self-start border-3 border-ink bg-cream px-4 py-2 text-sm font-bold uppercase tracking-wide hover:bg-peach">
                    View profile →
                  </button>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="border-3 border-ink bg-lilac p-10 text-center shadow-brutal">
            <p className="font-display text-2xl font-bold">No matches yet.</p>
            <p className="mt-2 font-medium">
              Try a different search or category — or list your business below.
            </p>
          </div>
        )}
      </Section>

      {/* List your business CTA */}
      <Section className="pb-20">
        <div className="flex flex-col items-start justify-between gap-6 border-3 border-ink bg-peach p-8 shadow-brutal-lg sm:p-12 md:flex-row md:items-center">
          <div>
            <h2 className="text-3xl font-bold sm:text-4xl">
              Run a business in Maine?
            </h2>
            <p className="mt-2 max-w-md font-medium text-ink/80">
              Add your business to the directory and get connected with
              customers, partners, and opportunities statewide.
            </p>
          </div>
          <Button href="/get-involved#directory" color="ink">
            List your business →
          </Button>
        </div>
      </Section>
    </>
  );
}
