import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import ChecklistPdfLink from "@/components/ChecklistPdfLink";
import { JsonLd } from "@/components/json-ld";
import { thirtyDayChallengeWeeks } from "@/lib/special-checklists";
import {
  buildBreadcrumbSchema,
  buildFaqPageSchema,
  buildLanguageAlternates,
} from "@/lib/seo";

type Props = { params: Promise<{ lang: string }> };

const PATH = "/30-day-declutter-challenge";
const PDF = "/checklists/en/30-day-declutter-challenge.pdf";
const PREVIEW = "/checklists/en/30-day-declutter-challenge.webp";

const faqs = [
  {
    question: "How much time does the 30-day declutter challenge take each day?",
    answer:
      "Each mission is designed to take 5 to 15 minutes. The goal is consistency without burnout—you clear one narrow drawer, shelf, or category instead of emptying an entire room.",
  },
  {
    question: "What if I miss a day during the challenge?",
    answer:
      "Do not restart at Day 1 and do not try to double up. Just pick up on the next unchecked line whenever you have 10 minutes. Finishing 20 days in 40 calendar days still transforms your home.",
  },
  {
    question: "Do I need to buy storage bins before starting?",
    answer:
      "No. Wait until you finish decluttering before buying any containers. All you need on Day 1 is a trash bag, a donation box, and a basket for items that belong in another room.",
  },
  {
    question: "Is the 30-day declutter challenge PDF free to print?",
    answer:
      "Yes. You can download the 2-page A4 printable tracker immediately with no signup or email required.",
  },
];

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  if ((await params).lang !== "en") notFound();
  return {
    title: "30-Day Declutter Challenge: Free Printable Checklist (PDF)",
    description:
      "Reset your home in 5 to 15 minutes a day with this 30-day declutter challenge. Download the free 2-page printable PDF checklist—no signup needed.",
    alternates: buildLanguageAlternates("en", PATH),
    openGraph: {
      images: [{ url: PREVIEW, width: 960, height: 1358 }],
    },
  };
}

export default async function ThirtyDayDeclutterChallengePage({ params }: Props) {
  if ((await params).lang !== "en") notFound();

  return (
    <main className="min-h-screen bg-[#f3f4ec] px-5 pb-20 pt-24 text-[#1a1c18] md:px-8">
      <JsonLd data={buildFaqPageSchema(faqs)} />
      <JsonLd
        data={buildBreadcrumbSchema("en", [
          { name: "Home", path: "/" },
          { name: "Declutter Checklist", path: "/declutter-checklist" },
          { name: "30-Day Declutter Challenge", path: PATH },
        ])}
      />
      <div className="mx-auto flex max-w-6xl flex-col gap-8">
        <section className="rounded-[2rem] bg-white px-6 py-10 shadow-sm ring-1 ring-black/5 md:px-10 md:py-14">
          <p className="text-xs font-bold uppercase tracking-widest text-[#59615d]">
            5–15 Minutes a Day · Free Printable PDF · No Signup
          </p>
          <h1 className="mt-3 max-w-4xl text-4xl font-bold tracking-[-0.05em] text-[#002d1c] md:text-6xl">
            30-Day Declutter Challenge (Free Printable Checklist)
          </h1>
          <p className="mt-5 max-w-3xl text-lg leading-8 text-[#414844]">
            One tiny, stoppable mission a day—from your wallet and junk drawer to
            your phone screenshots. No weekend marathons, no dumping your entire
            closet onto the bed, and no guilt if you skip a day.
          </p>
          <div className="mt-7 flex flex-wrap items-center gap-4">
            <ChecklistPdfLink
              href={PDF}
              area="30-day-declutter-challenge"
              locale="en"
              source="article"
              className="rounded-full bg-[#002d1c] px-6 py-3 text-sm font-bold text-white transition hover:bg-[#335748]"
            >
              Download Printable PDF (2 Pages)
            </ChecklistPdfLink>
            <Link
              href="/en/how-to-declutter-when-overwhelmed"
              className="rounded-full bg-[#dcebdd] px-6 py-3 text-sm font-bold text-[#002d1c] transition hover:bg-[#cbdcce]"
            >
              Feeling stuck? Try the 15-min reset →
            </Link>
          </div>
        </section>

        <section className="grid gap-8 rounded-[2rem] bg-white px-6 py-8 shadow-sm ring-1 ring-black/5 md:grid-cols-[260px_1fr] md:items-start md:px-8">
          <Image
            src={PREVIEW}
            alt="Preview of the 30-day declutter challenge printable PDF tracker"
            width={960}
            height={1358}
            sizes="(min-width: 768px) 260px, 80vw"
            className="mx-auto h-auto w-full max-w-[260px] rounded-sm shadow-md"
          />
          <div>
            <h2 className="text-2xl font-bold tracking-[-0.04em] text-[#002d1c] md:text-3xl">
              Three rules that make this challenge stick
            </h2>
            <ul className="mt-4 space-y-3 text-base leading-7 text-[#414844]">
              <li className="rounded-2xl bg-[#f9faf2] px-4 py-3">
                <strong className="text-[#002d1c]">Use the 3-Box Rule:</strong>{" "}
                Bring a Trash bag, a Donate box, and a Put-Back basket to each
                micro-task so you never wander off mid-session.
              </li>
              <li className="rounded-2xl bg-[#f9faf2] px-4 py-3">
                <strong className="text-[#002d1c]">Stop when the timer rings:</strong>{" "}
                Consistency beats marathon bursts. Leaving energy in the tank makes
                tomorrow&apos;s box easy to check off.
              </li>
              <li className="rounded-2xl bg-[#f9faf2] px-4 py-3">
                <strong className="text-[#002d1c]">Move donations out weekly:</strong>{" "}
                Days 7, 21, and 30 are built-in donation drop-offs so bags never pile
                up in your hallway.
              </li>
            </ul>
          </div>
        </section>

        <section className="rounded-[2rem] bg-white px-6 py-8 shadow-sm ring-1 ring-black/5 md:px-8">
          <h2 className="text-2xl font-bold tracking-[-0.04em] text-[#002d1c] md:text-3xl">
            Day-by-Day 30-Day Declutter Plan
          </h2>
          <div className="mt-6 grid gap-6 md:grid-cols-2">
            {thirtyDayChallengeWeeks.map((week) => (
              <article
                key={week.weekTitle}
                className="rounded-[1.5rem] bg-[#f9faf2] p-5"
              >
                <h3 className="text-lg font-bold text-[#002d1c]">
                  {week.weekTitle}
                </h3>
                <p className="mt-1 text-sm text-[#59615d]">{week.subtitle}</p>
                <ul className="mt-4 space-y-2.5 text-sm leading-6 text-[#414844]">
                  {week.days.map((d) => (
                    <li
                      key={d.day}
                      className="flex items-start justify-between gap-3 border-b border-[#e7eadf] pb-2 last:border-b-0 last:pb-0"
                    >
                      <span>
                        <strong className="text-[#2b694d]">Day {d.day}:</strong>{" "}
                        {d.task}
                      </span>
                      <span className="shrink-0 rounded-full bg-white px-2.5 py-0.5 text-xs font-semibold text-[#59615d]">
                        {d.minutes}
                      </span>
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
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
            Next Checklists &amp; Guides
          </h2>
          <ul className="mt-5 grid gap-3 text-sm font-semibold md:grid-cols-3 md:text-base">
            <li>
              <Link
                href="/en/declutter-checklist"
                className="block rounded-2xl bg-white/85 px-4 py-3 text-[#002d1c] hover:bg-white"
              >
                → Room-by-Room Declutter Checklists
              </Link>
            </li>
            <li>
              <Link
                href="/en/digital-declutter-checklist"
                className="block rounded-2xl bg-white/85 px-4 py-3 text-[#002d1c] hover:bg-white"
              >
                → Digital Declutter Checklist
              </Link>
            </li>
            <li>
              <Link
                href="/en/paperwork-declutter-checklist"
                className="block rounded-2xl bg-white/85 px-4 py-3 text-[#002d1c] hover:bg-white"
              >
                → Paperwork Retention Cheat Sheet
              </Link>
            </li>
          </ul>
        </section>
      </div>
    </main>
  );
}
