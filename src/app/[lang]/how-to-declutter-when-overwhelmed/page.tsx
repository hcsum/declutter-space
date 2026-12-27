import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import ChecklistPdfLink from "@/components/ChecklistPdfLink";
import InteractiveSpecialChecklist from "@/components/InteractiveSpecialChecklist";
import { JsonLd } from "@/components/json-ld";
import {
  overwhelmedMicroZones,
  overwhelmedResetPhases,
} from "@/lib/special-checklists";
import {
  buildBreadcrumbSchema,
  buildFaqPageSchema,
  buildLanguageAlternates,
} from "@/lib/seo";

type Props = { params: Promise<{ lang: string }> };

const PATH = "/how-to-declutter-when-overwhelmed";
const PDF = "/checklists/en/overwhelmed-declutter-reset.pdf";
const PREVIEW = "/checklists/en/overwhelmed-declutter-reset.webp";

const faqs = [
  {
    question: "Where do I start decluttering when I feel completely paralyzed?",
    answer:
      "Shrink the target until it feels almost too small: one drawer, one refrigerator door shelf, or your purse. Set a 15-minute timer and start with obvious trash only. Breaking paralysis matters more than how much you clear.",
  },
  {
    question: "Why shouldn't I empty my whole closet or room at once?",
    answer:
      "Dumping everything onto the bed creates a giant visual pile that spikes decision fatigue. If you run out of energy halfway through, your room ends up messier than when you started. Working one micro-zone at a time guarantees you finish cleaner than you began.",
  },
  {
    question: "What do I do when I can't decide whether to keep an item?",
    answer:
      "Skip it during your 15-minute sprint. Put your energy into obvious trash and clear no-brainers first. For hard-to-decide items, use a dated maybe box or our Second Look decision guide later.",
  },
  {
    question: "Should I keep going if I feel motivated when the timer rings?",
    answer:
      "Only if you still have the energy to close the loop (take trash out and drop off misplaced items). Stopping on a win—before exhaustion hits—makes it much easier to come back tomorrow.",
  },
];

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  if ((await params).lang !== "en") notFound();
  return {
    title: "How to Declutter When Overwhelmed: 15-Min Reset & Free PDF",
    description:
      "Don't know where to start? Use this 15-minute micro-step declutter protocol—no dumping out closets. Download the free 1-page emergency reset PDF.",
    alternates: buildLanguageAlternates("en", PATH),
    openGraph: {
      images: [{ url: PREVIEW, width: 960, height: 1358 }],
    },
  };
}

export default async function OverwhelmedDeclutterPage({ params }: Props) {
  if ((await params).lang !== "en") notFound();

  return (
    <main className="min-h-screen bg-[#f3f4ec] px-5 pb-20 pt-24 text-[#1a1c18] md:px-8">
      <JsonLd data={buildFaqPageSchema(faqs)} />
      <JsonLd
        data={buildBreadcrumbSchema("en", [
          { name: "Home", path: "/" },
          { name: "Declutter Checklist", path: "/declutter-checklist" },
          { name: "How to Declutter When Overwhelmed", path: PATH },
        ])}
      />
      <div className="mx-auto flex max-w-6xl flex-col gap-8">
        <section className="rounded-[2rem] bg-white px-6 py-10 shadow-sm ring-1 ring-black/5 md:px-10 md:py-14">
          <p className="text-xs font-bold uppercase tracking-widest text-[#59615d]">
            15-Minute Emergency Reset · Zero Closet-Dumping · Free PDF
          </p>
          <h1 className="mt-3 max-w-4xl text-4xl font-bold tracking-[-0.05em] text-[#002d1c] md:text-6xl">
            How to Declutter When Overwhelmed (15-Minute Reset)
          </h1>
          <p className="mt-5 max-w-3xl text-lg leading-8 text-[#414844]">
            When everything feels like too much, the answer isn&apos;t a bigger
            burst of willpower—it&apos;s a smaller target. Follow this stoppable
            15-minute protocol for one tiny spot, without ever turning your home
            upside down.
          </p>
          <div className="mt-7 flex flex-wrap items-center gap-4">
            <ChecklistPdfLink
              href={PDF}
              area="overwhelmed-declutter-reset"
              locale="en"
              source="article"
              className="rounded-full bg-[#002d1c] px-6 py-3 text-sm font-bold text-white transition hover:bg-[#335748]"
            >
              Download 15-Min Emergency Reset PDF
            </ChecklistPdfLink>
            <Link
              href="/en/30-day-declutter-challenge"
              className="rounded-full bg-[#dcebdd] px-6 py-3 text-sm font-bold text-[#002d1c] transition hover:bg-[#cbdcce]"
            >
              Ready for daily wins? 30-Day Challenge →
            </Link>
          </div>
        </section>

        <section className="grid gap-8 rounded-[2rem] bg-white px-6 py-8 shadow-sm ring-1 ring-black/5 md:grid-cols-[260px_1fr] md:items-center md:px-8">
          <Image
            src={PREVIEW}
            alt="Preview of the 15-minute overwhelmed declutter reset PDF sheet"
            width={960}
            height={1358}
            sizes="(min-width: 768px) 260px, 80vw"
            className="mx-auto h-auto w-full max-w-[260px] rounded-sm shadow-md"
          />
          <div>
            <h2 className="text-2xl font-bold tracking-[-0.04em] text-[#002d1c] md:text-3xl">
              Why 15 Minutes Breaks Paralysis
            </h2>
            <p className="mt-3 text-base leading-7 text-[#414844]">
              Decision fatigue makes an entire room feel impossible. Working one
              micro-zone with a strict timer removes the pressure to finish
              everything—and guarantees you leave the space cleaner than you found
              it.
            </p>
          </div>
        </section>

        <InteractiveSpecialChecklist
          storageKey="special-checklist:en-overwhelmed-reset"
          locale="en"
          title="The 15-Minute Micro-Step Protocol"
          printTitle="15-Minute Overwhelmed Declutter Reset"
          subtitle="Check off each step as you go, or customize the steps for your own low-energy routine."
          initialSections={overwhelmedResetPhases.map((phase, sIdx) => ({
            heading: phase.heading,
            note: phase.note,
            items: phase.items.map((text, iIdx) => ({
              id: `overwhelmed-${sIdx}-${iIdx}`,
              text,
            })),
          }))}
          columns={1}
        />

        <section className="rounded-[2rem] bg-[#fff4df] px-6 py-8 shadow-sm ring-1 ring-black/5 md:px-8">
          <h2 className="text-2xl font-bold tracking-[-0.04em] text-[#573611] md:text-3xl">
            8 Low-Stress Micro-Zones to Start With Today
          </h2>
          <p className="mt-2 max-w-3xl text-base leading-7 text-[#7a5228]">
            Don&apos;t waste energy deciding where to start. Pick the first spot on
            this list that is within arm&apos;s reach right now:
          </p>
          <ul className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {overwhelmedMicroZones.map((zone) => (
              <li
                key={zone}
                className="rounded-2xl bg-white/85 px-4 py-3 text-sm font-semibold text-[#573611]"
              >
                {zone}
              </li>
            ))}
          </ul>
        </section>

        <section className="rounded-[2rem] bg-white px-6 py-8 shadow-sm ring-1 ring-black/5 md:px-8">
          <h2 className="text-2xl font-bold tracking-[-0.04em] text-[#002d1c] md:text-3xl">
            Frequently Asked Questions
          </h2>
          <div className="mt-6 space-y-4">
            {faqs.map((faq) => (
              <div
                key={faq.question}
                className="rounded-[1.5rem] bg-[#f9faf2] px-5 py-5"
              >
                <h3 className="text-lg font-bold text-[#002d1c]">
                  {faq.question}
                </h3>
                <p className="mt-2 text-sm leading-6 text-[#414844] md:text-base md:leading-7">
                  {faq.answer}
                </p>
              </div>
            ))}
          </div>
        </section>

        <section className="rounded-[2rem] bg-[#dcebdd] px-6 py-8 shadow-sm ring-1 ring-black/5 md:px-8">
          <h2 className="text-2xl font-bold tracking-[-0.04em] text-[#002d1c] md:text-3xl">
            Keep Going Gently
          </h2>
          <ul className="mt-5 grid gap-3 text-sm font-semibold md:grid-cols-3 md:text-base">
            <li>
              <Link
                href="/en/adhd-cleaning-checklist"
                className="block rounded-2xl bg-white/85 px-4 py-3 text-[#002d1c] hover:bg-white"
              >
                → ADHD-Friendly Cleaning Checklist
              </Link>
            </li>
            <li>
              <Link
                href="/en/decluttering-decision-guide"
                className="block rounded-2xl bg-white/85 px-4 py-3 text-[#002d1c] hover:bg-white"
              >
                → Second Look Decision Guide
              </Link>
            </li>
            <li>
              <Link
                href="/en/30-day-declutter-challenge"
                className="block rounded-2xl bg-white/85 px-4 py-3 text-[#002d1c] hover:bg-white"
              >
                → 30-Day Declutter Challenge
              </Link>
            </li>
          </ul>
        </section>
      </div>
    </main>
  );
}
