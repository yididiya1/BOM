import type { Metadata } from "next";
import { Section, Kicker, PageHeader, Button } from "@/components/ui";

export const metadata: Metadata = {
  title: "Get Involved — Black Owned Maine",
  description:
    "Join the ecosystem: list your business, nominate a story, partner with us, or support our work across Maine.",
};

const ways = [
  {
    id: "directory",
    tag: "Entrepreneurs",
    color: "bg-clay text-paper",
    title: "List your business",
    body: "Join the Maine Business Directory and connect with customers, partners, and opportunities statewide.",
    cta: "Add your business",
  },
  {
    id: "nominate",
    tag: "Storytelling",
    color: "bg-lilac",
    title: "Nominate a story",
    body: "Know an entrepreneur with a story to tell? Nominate them for Standing On Bidness or a business spotlight.",
    cta: "Nominate someone",
  },
  {
    id: "partner",
    tag: "Organizations",
    color: "bg-peach",
    title: "Partner with us",
    body: "Funders, institutions, and community organizations — let's build pathways to opportunity together.",
    cta: "Start a conversation",
  },
  {
    id: "donate",
    tag: "Supporters",
    color: "bg-plum text-paper",
    title: "Support the work",
    body: "Your support fuels visibility, innovation, and community-led growth for entrepreneurs across Maine.",
    cta: "Donate",
  },
];

export default function GetInvolved() {
  return (
    <>
      <PageHeader
        kicker="Get Involved"
        title={
          <>
            There&apos;s a place for you in this{" "}
            <span className="text-clay">ecosystem</span>.
          </>
        }
        intro="Entrepreneur, storyteller, partner, or supporter — every connection strengthens Maine's economy. Here's how to plug in."
        color="berry"
      />

      {/* Ways to get involved */}
      <Section className="py-16 sm:py-20">
        <div className="grid gap-6 sm:grid-cols-2">
          {ways.map((w) => (
            <div
              key={w.id}
              id={w.id}
              className="flex flex-col border-3 border-ink bg-paper shadow-brutal scroll-mt-24"
            >
              <div className={`border-b-3 border-ink ${w.color} px-6 py-4`}>
                <span className="brutal-tag bg-paper text-xs text-ink">
                  {w.tag}
                </span>
              </div>
              <div className="flex flex-1 flex-col p-6">
                <h2 className="text-2xl font-bold">{w.title}</h2>
                <p className="mt-2 flex-1 font-medium text-ink/80">{w.body}</p>
                <a
                  href="#contact"
                  className="mt-5 self-start border-3 border-ink bg-peach px-5 py-2.5 text-sm font-bold uppercase tracking-wide shadow-brutal-sm transition-all hover:translate-x-0.5 hover:translate-y-0.5 hover:shadow-none"
                >
                  {w.cta} →
                </a>
              </div>
            </div>
          ))}
        </div>
      </Section>

      {/* Contact form */}
      <Section id="contact" className="pb-16 sm:pb-20 scroll-mt-24">
        <div className="grid gap-8 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <Kicker>Reach Out</Kicker>
            <h2 className="mt-4 text-3xl font-bold sm:text-4xl">
              Let&apos;s start a conversation.
            </h2>
            <p className="mt-4 text-lg font-medium text-ink/80">
              Tell us a little about you and how you&apos;d like to connect.
              We&apos;ll get back to you soon.
            </p>
            <div className="mt-6 space-y-3">
              <div className="flex items-center gap-3 border-3 border-ink bg-paper p-4 shadow-brutal-sm">
                <span className="text-xl">✉</span>
                <a
                  href="mailto:hello@blackownedmaine.com"
                  className="font-bold hover:text-clay"
                >
                  hello@blackownedmaine.com
                </a>
              </div>
              <div className="flex items-center gap-3 border-3 border-ink bg-paper p-4 shadow-brutal-sm">
                <span className="text-xl">📍</span>
                <span className="font-bold">Portland, Maine</span>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7">
            {/* Static form — wire to Formspree, Resend, or a route handler. */}
            <form
              action="#"
              className="border-3 border-ink bg-paper p-6 shadow-brutal-lg sm:p-8"
            >
              <div className="grid gap-5 sm:grid-cols-2">
                <Field label="Name" name="name" />
                <Field label="Email" name="email" type="email" />
              </div>
              <div className="mt-5">
                <label className="block">
                  <span className="text-sm font-extrabold uppercase tracking-[0.2em]">
                    I&apos;m reaching out as
                  </span>
                  <select
                    name="role"
                    className="mt-2 w-full border-3 border-ink bg-cream px-4 py-3 text-base font-medium outline-none focus:bg-lilac"
                  >
                    <option>An entrepreneur</option>
                    <option>A storyteller / nominator</option>
                    <option>A potential partner</option>
                    <option>A supporter</option>
                    <option>Something else</option>
                  </select>
                </label>
              </div>
              <div className="mt-5">
                <label className="block">
                  <span className="text-sm font-extrabold uppercase tracking-[0.2em]">
                    Message
                  </span>
                  <textarea
                    name="message"
                    rows={5}
                    placeholder="How can we connect?"
                    className="mt-2 w-full border-3 border-ink bg-cream px-4 py-3 text-base font-medium outline-none focus:bg-lilac focus:placeholder:text-ink/60"
                  />
                </label>
              </div>
              <button
                type="submit"
                className="mt-6 w-full border-3 border-ink bg-clay px-6 py-4 text-base font-bold uppercase tracking-wide text-paper shadow-brutal transition-all hover:translate-x-1 hover:translate-y-1 hover:shadow-none sm:w-auto"
              >
                Send message →
              </button>
            </form>
          </div>
        </div>
      </Section>

      {/* Newsletter band */}
      <Section className="pb-20">
        <div className="flex flex-col items-start justify-between gap-6 border-3 border-ink bg-ink p-8 text-cream shadow-brutal-lg sm:p-12 md:flex-row md:items-center">
          <div>
            <Kicker>Stay Connected</Kicker>
            <h2 className="mt-4 text-3xl font-bold sm:text-4xl">
              Get stories & opportunities in your inbox.
            </h2>
          </div>
          <Button href="mailto:hello@blackownedmaine.com?subject=Newsletter%20signup" color="clay">
            Join the newsletter →
          </Button>
        </div>
      </Section>
    </>
  );
}

function Field({
  label,
  name,
  type = "text",
}: {
  label: string;
  name: string;
  type?: string;
}) {
  return (
    <label className="block">
      <span className="text-sm font-extrabold uppercase tracking-[0.2em]">
        {label}
      </span>
      <input
        type={type}
        name={name}
        className="mt-2 w-full border-3 border-ink bg-cream px-4 py-3 text-base font-medium outline-none focus:bg-lilac"
      />
    </label>
  );
}
