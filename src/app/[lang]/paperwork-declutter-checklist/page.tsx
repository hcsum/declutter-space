import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import ChecklistPdfLink from "@/components/ChecklistPdfLink";
import InteractiveSpecialChecklist from "@/components/InteractiveSpecialChecklist";
import { JsonLd } from "@/components/json-ld";
import {
  paperworkPurgeSteps,
  paperworkRetentionRows,
} from "@/lib/special-checklists";
import {
  buildBreadcrumbSchema,
  buildFaqPageSchema,
  buildLanguageAlternates,
} from "@/lib/seo";

type Props = { params: Promise<{ lang: string }> };

const PATH = "/paperwork-declutter-checklist";
const PDF = "/checklists/en/paperwork-declutter-checklist.pdf";
const PREVIEW = "/checklists/en/paperwork-declutter-checklist.webp";

const faqs = [
  {
    question: "How long should I keep utility bills and bank statements?",
    answer:
      "For personal use, keep routine utility bills for 1 month (until the next bill confirms payment) and bank or credit card statements for 1 year. Keep them for 7 years if they support tax deductions or business expenses.",
  },
  {
    question: "Do I need to keep paper instruction manuals?",
    answer:
      "Almost never. Nearly every appliance and gadget manual is available online as a free PDF by searching the brand and model number. Keep paper copies only for major home systems or complex equipment.",
  },
  {
    question: "How long should I keep product warranties and receipts?",
    answer:
      "Keep everyday store receipts for 30 to 90 days until the return window closes. Staple high-value receipts to their warranty cards and keep them for as long as you own the item or until the warranty expires.",
  },
  {
    question: "What if I'm afraid of shredding something important?",
    answer:
      "Use a 'Review — Next Year' folder for uncertain papers. If you never open that folder for 12 months, you can shred its contents with confidence. Keep vital records (birth/marriage certificates, deeds, wills, passports) forever in a fireproof box.",
  },
];

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  if ((await params).lang !== "en") notFound();
  return {
    title: "Paperwork Declutter Checklist: How Long to Keep Bills (PDF)",
    description:
      "Clear paper clutter without fear of tossing vital records. Includes a bills, warranties & manuals retention cheat sheet plus a free 2-page PDF.",
    alternates: buildLanguageAlternates("en", PATH),
    openGraph: {
      images: [{ url: PREVIEW, width: 960, height: 1358 }],
    },
  };
}

export default async function PaperworkDeclutterChecklistPage({ params }: Props) {
  if ((await params).lang !== "en") notFound();

  return (
    <main className="min-h-screen bg-[#f3f4ec] px-5 pb-20 pt-24 text-[#1a1c18] md:px-8">
      <JsonLd data={buildFaqPageSchema(faqs)} />
      <JsonLd
        data={buildBreadcrumbSchema("en", [
          { name: "Home", path: "/" },
          { name: "Declutter Checklist", path: "/declutter-checklist" },
          { name: "Paperwork Declutter Checklist", path: PATH },
        ])}
      />
      <div className="mx-auto flex max-w-6xl flex-col gap-8">
        <section className="rounded-[2rem] bg-white px-6 py-10 shadow-sm ring-1 ring-black/5 md:px-10 md:py-14">
          <p className="text-xs font-bold uppercase tracking-widest text-[#59615d]">
            Bills · Warranties · Manuals · Tax Records · Free 2-Page PDF
          </p>
          <h1 className="mt-3 max-w-4xl text-4xl font-bold tracking-[-0.05em] text-[#002d1c] md:text-6xl">
            Paperwork Declutter Checklist &amp; Retention Cheat Sheet
          </h1>
          <p className="mt-5 max-w-3xl text-lg leading-8 text-[#414844]">
            Paper piles grow because we&apos;re afraid of shredding the wrong
            document. Use this quick-reference retention table for bills,
            warranties, manuals, and tax records—then purge your stack in 20
            minutes.
          </p>
          <div className="mt-7 flex flex-wrap items-center gap-4">
            <ChecklistPdfLink
              href={PDF}
              area="paperwork-declutter-checklist"
              locale="en"
              source="article"
              className="rounded-full bg-[#002d1c] px-6 py-3 text-sm font-bold text-white transition hover:bg-[#335748]"
            >
              Download Retention Cheat Sheet + Checklist PDF
            </ChecklistPdfLink>
            <Link
              href="/en/how-to-declutter-your-home-office"
              className="rounded-full bg-[#dcebdd] px-6 py-3 text-sm font-bold text-[#002d1c] transition hover:bg-[#cbdcce]"
            >
              Home Office Declutter Guide →
            </Link>
          </div>
        </section>

        <section className="rounded-[2rem] bg-white px-6 py-8 shadow-sm ring-1 ring-black/5 md:px-8">
          <h2 className="text-2xl font-bold tracking-[-0.04em] text-[#002d1c] md:text-3xl">
            How Long to Keep Household Paperwork
          </h2>
          <p className="mt-2 text-sm text-[#59615d]">
            General household guidelines—always check local tax or legal rules if
            a document relates to business expenses, property, or ongoing disputes.
          </p>
          <div className="mt-5 overflow-x-auto">
            <table className="w-full min-w-[600px] border-collapse text-left text-sm">
              <thead>
                <tr className="border-b-2 border-[#2b694d] text-xs uppercase tracking-wider text-[#59615d]">
                  <th className="py-3 pr-4">Document Type</th>
                  <th className="py-3 pr-4">Keep For</th>
                  <th className="py-3">What to Do</th>
                </tr>
              </thead>
              <tbody>
                {paperworkRetentionRows.map((row) => (
                  <tr
                    key={row.category}
                    className="border-b border-[#e7eadf] last:border-b-0"
                  >
                    <td className="py-3.5 pr-4 font-semibold text-[#002d1c]">
                      {row.category}
                    </td>
                    <td className="py-3.5 pr-4">
                      <span className="inline-block rounded-full bg-[#dcebdd] px-3 py-1 text-xs font-bold text-[#002d1c]">
                        {row.keepFor}
                      </span>
                    </td>
                    <td className="py-3.5 text-[#414844]">{row.action}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        <section className="grid gap-8 rounded-[2rem] bg-white px-6 py-8 shadow-sm ring-1 ring-black/5 md:grid-cols-[260px_1fr] md:items-center md:px-8">
          <Image
            src={PREVIEW}
            alt="Preview of the paperwork retention cheat sheet and declutter checklist PDF"
            width={960}
            height={1358}
            sizes="(min-width: 768px) 260px, 80vw"
            className="mx-auto h-auto w-full max-w-[260px] rounded-sm shadow-md"
          />
          <div>
            <h2 className="text-2xl font-bold tracking-[-0.04em] text-[#002d1c] md:text-3xl">
              Print the 2-Page Retention Cheat Sheet
            </h2>
            <p className="mt-3 text-base leading-7 text-[#414844]">
              Keep Page 1 inside your filing cabinet so you never hesitate over
              utility bills, warranties, or manuals again, and use the interactive
              checklist below to clear your current paper stack.
            </p>
          </div>
        </section>

        <InteractiveSpecialChecklist
          storageKey="special-checklist:en-paperwork-purge"
          locale="en"
          title="6-Step Paperwork Purge (20 Minutes)"
          printTitle="Paperwork Declutter Checklist"
          subtitle="Check off each step as you sort your pile, or add specific folders and accounts you need to review."
          initialSections={[
            {
              heading: "Step-by-Step Paper Purge",
              items: paperworkPurgeSteps.map((text, idx) => ({
                id: `paper-${idx}`,
                text,
              })),
            },
          ]}
          columns={1}
        />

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
            Related Guides
          </h2>
          <ul className="mt-5 grid gap-3 text-sm font-semibold md:grid-cols-3 md:text-base">
            <li>
              <Link
                href="/en/how-to-declutter-your-home-office"
                className="block rounded-2xl bg-white/85 px-4 py-3 text-[#002d1c] hover:bg-white"
              >
                → How to Declutter Your Home Office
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
                href="/en/decluttering-after-a-death"
                className="block rounded-2xl bg-white/85 px-4 py-3 text-[#002d1c] hover:bg-white"
              >
                → Decluttering After a Death (Documents &amp; 4-Box PDF)
              </Link>
            </li>
          </ul>
        </section>
      </div>
    </main>
  );
}
