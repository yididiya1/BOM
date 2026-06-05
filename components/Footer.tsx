import Link from "next/link";

const explore = [
  { href: "/about", label: "About" },
  { href: "/programs", label: "What We Do" },
  { href: "/stories", label: "Stories" },
  { href: "/directory", label: "Business Directory" },
  { href: "/get-involved", label: "Get Involved" },
];

const programs = [
  { href: "/directory", label: "Maine Business Directory" },
  { href: "/stories", label: "Standing On Bidness" },
  { href: "/programs#innovation", label: "MTI Tech Cohort" },
  { href: "/programs#capital", label: "Capital & Sustainability" },
];

export default function Footer() {
  return (
    <footer className="border-t-5 border-ink bg-ink text-cream">
      <div className="mx-auto max-w-6xl px-5 py-14 sm:px-8">
        {/* Big CTA strip */}
        <div className="mb-12 flex flex-col items-start justify-between gap-6 border-3 border-cream bg-clay p-8 text-paper shadow-[10px_10px_0_0_#FBF3E7] md:flex-row md:items-center">
          <div>
            <h2 className="text-3xl font-bold sm:text-4xl">
              Let&apos;s build a more inclusive Maine economy.
            </h2>
            <p className="mt-2 max-w-md font-medium">
              Join the ecosystem — as an entrepreneur, partner, or supporter.
            </p>
          </div>
          <Link
            href="/get-involved"
            className="shrink-0 border-3 border-cream bg-cream px-6 py-4 text-base font-bold uppercase tracking-wide text-ink transition-transform hover:-translate-y-1"
          >
            Get Involved →
          </Link>
        </div>

        <div className="grid gap-10 md:grid-cols-4">
          <div className="md:col-span-1">
            <div className="flex items-center gap-2">
              <span className="flex h-10 w-10 items-center justify-center border-3 border-cream bg-clay font-display text-lg font-bold">
                B
              </span>
              <span className="font-display text-lg font-bold leading-none">
                Black Owned
                <span className="block text-clay">Maine</span>
              </span>
            </div>
            <p className="mt-4 text-sm text-cream/80">
              Connecting entrepreneurs, communities, stories, and opportunities
              across Maine.
            </p>
            <p className="mt-4 text-sm font-bold text-clay">
              Portland, Maine · Est. 2020
            </p>
          </div>

          <div>
            <h3 className="text-sm font-extrabold uppercase tracking-[0.2em] text-clay">
              Explore
            </h3>
            <ul className="mt-4 space-y-2">
              {explore.map((l) => (
                <li key={l.href}>
                  <Link
                    href={l.href}
                    className="text-sm font-medium text-cream/90 hover:text-clay hover:underline"
                  >
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-extrabold uppercase tracking-[0.2em] text-clay">
              Initiatives
            </h3>
            <ul className="mt-4 space-y-2">
              {programs.map((l) => (
                <li key={l.label}>
                  <Link
                    href={l.href}
                    className="text-sm font-medium text-cream/90 hover:text-clay hover:underline"
                  >
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-extrabold uppercase tracking-[0.2em] text-clay">
              Connect
            </h3>
            <ul className="mt-4 space-y-2 text-sm font-medium text-cream/90">
              <li>
                <a
                  href="mailto:hello@blackownedmaine.com"
                  className="hover:text-clay hover:underline"
                >
                  hello@blackownedmaine.com
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-clay hover:underline">
                  Instagram
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-clay hover:underline">
                  LinkedIn
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-clay hover:underline">
                  Newsletter
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-3 border-t-3 border-cream/30 pt-6 text-xs text-cream/60 sm:flex-row sm:items-center">
          <p>
            © {new Date().getFullYear()} Black Owned Maine. A Maine-based
            nonprofit organization.
          </p>
          <p className="font-bold uppercase tracking-[0.2em] text-clay">
            Visibility · Innovation · Community-Led Growth
          </p>
        </div>
      </div>
    </footer>
  );
}
