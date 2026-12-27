import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import ChecklistPdfLink from "@/components/ChecklistPdfLink";
import { JsonLd } from "@/components/json-ld";
import { digitalDeclutterPhases } from "@/lib/special-checklists";
import {
  buildBreadcrumbSchema,
  buildFaqPageSchema,
  buildLanguageAlternates,
} from "@/lib/seo";

type Props = { params: Promise<{ lang: string }> };

const PATH = "/digital-declutter-checklist";
const PDF = "/checklists/en/digital-declutter-checklist.pdf";
const PREVIEW = "/checklists/en/digital-declutter-checklist.webp";

const faqs = [
  {
    question: "Where should I start when my phone storage is full?",
    answer:
      "Start with your Screenshots album and largest videos. Those two categories usually free up gigabytes in under 10 minutes without forcing hard sentimental decisions—just remember to empty the Recently Deleted folder afterward.",
  },
  {
    question: "Should I back up my photos before doing a digital declutter?",
    answer:
      "Yes. Always confirm your iCloud, Google Photos, or external drive backup is up to date before bulk-deleting photos, videos, or local Downloads.",
  },
  {
    question: "How often should I do a digital declutter?",
    answer:
      "Once you finish the initial 5-phase reset, a 15-minute sweep on the 1st of each month (clearing screenshots, Downloads, and Recently Deleted) keeps clutter from ever piling back up.",
  },
  {
    question: "How do I declutter thousands of old photos without getting overwhelmed?",
    answer:
      "Search by month or date (for example, today's date across past years) and delete blurry shots and duplicates for 5 minutes a day. You do not need to sort your entire camera roll in one sitting.",
  },
];

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  if ((await params).lang !== "en") notFound();
  return {
    title: "Digital Declutter Checklist: Photos, Screenshots & Files (PDF)",
    description:
      "Free printable digital declutter checklist to clean phone photos, screenshots, apps, and old downloads in 5 calm phases. Reclaim storage fast.",
    alternates: buildLanguageAlternates("en", PATH),
    openGraph: {
      images: [{ url: PREVIEW, width: 960, height: 1358 }],
    },
  };
}

export default async function DigitalDeclutterChecklistPage({ params }: Props) {
  if ((await params).lang !== "en") notFound();

  return (
    <main className="min-h-screen bg-[#f3f4ec] px-5 pb-20 pt-24 text-[#1a1c18] md:px-8">
      <JsonLd data={buildFaqPageSchema(faqs)} />
      <JsonLd
        data={buildBreadcrumbSchema("en", [
          { name: "Home", path: "/" },
          { name: "Declutter Checklist", path: "/declutter-checklist" },
          { name: "Digital Declutter Checklist", path: PATH },
        ])}
      />
      <div className="mx-auto flex max-w-6xl flex-col gap-8">
        <section className="rounded-[2rem] bg-white px-6 py-10 shadow-sm ring-1 ring-black/5 md:px-10 md:py-14">
          <p className="text-xs font-bold uppercase tracking-widest text-[#59615d]">
            Phone · Photos · Screenshots · Files · Free 1-Page PDF
          </p>
          <h1 className="mt-3 max-w-4xl text-4xl font-bold tracking-[-0.05em] text-[#002d1c] md:text-6xl">
            Digital Declutter Checklist (Phone, Photos &amp; Files)
          </h1>
          <p className="mt-5 max-w-3xl text-lg leading-8 text-[#414844]">
            A practical 5-phase checklist for clearing screenshots, blurry camera
            roll bursts, forgotten downloads, and noisy notifications—so you free
            up storage and calm your home screen in under an hour.
          </p>
          <div className="mt-7 flex flex-wrap items-center gap-4">
            <ChecklistPdfLink
              href={PDF}
              area="digital-declutter-checklist"
              locale="en"
              source="article"
              className="rounded-full bg-[#002d1c] px-6 py-3 text-sm font-bold text-white transition hover:bg-[#335748]"
            >
              Download 1-Page Printable PDF
            </ChecklistPdfLink>
            <Link
              href="/en/declutter-checklist/smartphone"
              className="rounded-full bg-[#dcebdd] px-6 py-3 text-sm font-bold text-[#002d1c] transition hover:bg-[#cbdcce]"
            >
              Interactive Smartphone Checklist →
            </Link>
          </div>
        </section>

        <section className="grid gap-8 rounded-[2rem] bg-white px-6 py-8 shadow-sm ring-1 ring-black/5 md:grid-cols-[260px_1fr] md:items-start md:px-8">
          <Image
            src={PREVIEW}
            alt="Preview of the 1-page printable digital declutter checklist PDF"
            width={960}
            height={1358}
            sizes="(min-width: 768px) 260px, 80vw"
            className="mx-auto h-auto w-full max-w-[260px] rounded-sm shadow-md"
          />
          <div className="space-y-4">
            <h2 className="text-2xl font-bold tracking-[-0.04em] text-[#002d1c] md:text-3xl">
              The 5-Phase Digital Cleanup Order
            </h2>
            <p className="text-base leading-7 text-[#414844]">
              Order matters when cleaning digital clutter. Backing up first removes
              anxiety; tackling screenshots and Downloads next delivers immediate
              storage wins before you touch emails or bookmarks.
            </p>
            <div className="space-y-4">
              {digitalDeclutterPhases.map((phase) => (
                <article
                  key={phase.heading}
                  className="rounded-[1.5rem] bg-[#f9faf2] p-5"
                >
                  <h3 className="text-lg font-bold text-[#002d1c]">
                    {phase.heading}
                  </h3>
                  {phase.note && (
                    <p className="mt-1 text-sm text-[#59615d]">{phase.note}</p>
                  )}
                  <ul className="mt-3 space-y-2 text-sm leading-6 text-[#414844]">
                    {phase.items.map((item) => (
                      <li key={item} className="flex items-start gap-2.5">
                        <span
                          aria-hidden
                          className="mt-1.5 h-3.5 w-3.5 shrink-0 rounded-sm border border-[#7b9385]"
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </article>
              ))}
            </div>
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
            Related Checklists
          </h2>
          <ul className="mt-5 grid gap-3 text-sm font-semibold md:grid-cols-3 md:text-base">
            <li>
              <Link
                href="/en/declutter-checklist/smartphone"
                className="block rounded-2xl bg-white/85 px-4 py-3 text-[#002d1c] hover:bg-white"
              >
                → Interactive Smartphone Checklist
              </Link>
            </li>
            <li>
              <Link
                href="/en/paperwork-declutter-checklist"
                className="block rounded-2xl bg-white/85 px-4 py-3 text-[#002d1c] hover:bg-white"
              >
                → Paperwork Declutter Checklist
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
