"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";

const links = [
  { href: "/about", label: "About" },
  { href: "/programs", label: "What We Do" },
  { href: "/stories", label: "Stories" },
  { href: "/directory", label: "Directory" },
  { href: "/get-involved", label: "Get Involved" },
];

export default function Nav() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b-3 border-ink bg-cream">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-5 py-3 sm:px-8">
        {/* Logo */}
        <Link
          href="/"
          className="group flex items-center gap-2"
          onClick={() => setOpen(false)}
        >
          <span className="flex h-10 w-10 items-center justify-center border-3 border-ink bg-clay text-lg font-display font-bold text-paper shadow-brutal-sm transition-transform group-hover:-rotate-6">
            B
          </span>
          <span className="font-display text-xl font-bold leading-none tracking-tight">
            Black Owned
            <span className="block text-clay">Maine</span>
          </span>
        </Link>

        {/* Desktop links */}
        <nav className="hidden items-center gap-1 lg:flex">
          {links.map((l) => {
            const active = pathname === l.href;
            return (
              <Link
                key={l.href}
                href={l.href}
                className={`border-3 px-3 py-2 text-sm font-bold uppercase tracking-wide transition-all ${
                  active
                    ? "border-ink bg-ink text-cream"
                    : "border-transparent hover:border-ink hover:bg-peach"
                }`}
              >
                {l.label}
              </Link>
            );
          })}
          <a
            href="https://givebutter.com/bom-donor-form"
            target="_blank"
            rel="noreferrer"
            className="ml-2 border-3 border-ink bg-plum px-4 py-2 text-sm font-bold uppercase tracking-wide text-paper shadow-brutal-sm transition-all hover:translate-x-0.5 hover:translate-y-0.5 hover:shadow-none"
          >
            Donate
          </a>
        </nav>

        {/* Mobile toggle */}
        <button
          aria-label="Toggle menu"
          onClick={() => setOpen((o) => !o)}
          className="flex h-10 w-10 items-center justify-center border-3 border-ink bg-peach shadow-brutal-sm lg:hidden"
        >
          <span className="text-xl font-bold">{open ? "✕" : "☰"}</span>
        </button>
      </div>

      {/* Mobile menu */}
      {open && (
        <nav className="border-t-3 border-ink bg-cream px-5 py-4 lg:hidden">
          <div className="flex flex-col gap-2">
            {links.map((l) => (
              <Link
                key={l.href}
                href={l.href}
                onClick={() => setOpen(false)}
                className={`border-3 border-ink px-4 py-3 text-base font-bold uppercase tracking-wide ${
                  pathname === l.href ? "bg-ink text-cream" : "bg-paper"
                }`}
              >
                {l.label}
              </Link>
            ))}
            <a
              href="https://givebutter.com/bom-donor-form"
              target="_blank"
              rel="noreferrer"
              onClick={() => setOpen(false)}
              className="border-3 border-ink bg-plum px-4 py-3 text-base font-bold uppercase tracking-wide text-paper"
            >
              Donate
            </a>
          </div>
        </nav>
      )}
    </header>
  );
}
