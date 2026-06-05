import Link from "next/link";
import { ReactNode } from "react";

type Color = "clay" | "berry" | "plum" | "lilac" | "peach" | "ink" | "paper";

const colorBg: Record<Color, string> = {
  clay: "bg-clay text-paper",
  berry: "bg-berry text-paper",
  plum: "bg-plum text-paper",
  lilac: "bg-lilac text-ink",
  peach: "bg-peach text-ink",
  ink: "bg-ink text-cream",
  paper: "bg-paper text-ink",
};

const colorFill: Record<Color, string> = {
  clay: "bg-clay",
  berry: "bg-berry",
  plum: "bg-plum",
  lilac: "bg-lilac",
  peach: "bg-peach",
  ink: "bg-ink",
  paper: "bg-paper",
};

/* ---- Button / Link button ---- */
export function Button({
  href,
  children,
  color = "ink",
  className = "",
}: {
  href: string;
  children: ReactNode;
  color?: Color;
  className?: string;
}) {
  const external = href.startsWith("http");
  const cls = `inline-flex items-center justify-center gap-2 border-3 border-ink ${colorBg[color]} px-6 py-3 text-base font-bold uppercase tracking-wide shadow-brutal transition-all duration-150 hover:translate-x-1 hover:translate-y-1 hover:shadow-none active:translate-x-1 active:translate-y-1 ${className}`;
  if (external) {
    return (
      <a href={href} target="_blank" rel="noreferrer" className={cls}>
        {children}
      </a>
    );
  }
  return (
    <Link href={href} className={cls}>
      {children}
    </Link>
  );
}

/* ---- Section wrapper ---- */
export function Section({
  children,
  className = "",
  id,
}: {
  children: ReactNode;
  className?: string;
  id?: string;
}) {
  return (
    <section id={id} className={`px-5 sm:px-8 ${className}`}>
      <div className="mx-auto max-w-6xl">{children}</div>
    </section>
  );
}

/* ---- Kicker label ---- */
export function Kicker({ children }: { children: ReactNode }) {
  return <span className="kicker">{children}</span>;
}

/* ---- Tag pill ---- */
export function Tag({
  children,
  color = "paper",
}: {
  children: ReactNode;
  color?: Color;
}) {
  return (
    <span className={`brutal-tag ${colorBg[color]}`}>{children}</span>
  );
}

/* ---- Generic card ---- */
export function Card({
  children,
  color = "paper",
  className = "",
}: {
  children: ReactNode;
  color?: Color;
  className?: string;
}) {
  return (
    <div
      className={`border-3 border-ink ${colorBg[color]} shadow-brutal ${className}`}
    >
      {children}
    </div>
  );
}

/* ---- Page header banner ---- */
export function PageHeader({
  kicker,
  title,
  intro,
  color = "peach",
}: {
  kicker: string;
  title: ReactNode;
  intro?: ReactNode;
  color?: Color;
}) {
  return (
    <div className={`border-b-3 border-ink ${colorFill[color]} bg-dots`}>
      <div className="mx-auto max-w-6xl px-5 py-14 sm:px-8 sm:py-20">
        <span className="kicker">{kicker}</span>
        <h1 className="mt-5 max-w-3xl text-4xl font-bold leading-[1.02] sm:text-6xl">
          {title}
        </h1>
        {intro && (
          <p className="mt-6 max-w-2xl text-lg font-medium text-ink/80">
            {intro}
          </p>
        )}
      </div>
    </div>
  );
}

export { colorFill };
export type { Color };
