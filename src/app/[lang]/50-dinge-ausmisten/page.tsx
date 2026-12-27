import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import ChecklistPdfLink from "@/components/ChecklistPdfLink";
import { JsonLd } from "@/components/json-ld";
import { de50DingeCategories } from "@/lib/special-checklists";
import {
  buildBreadcrumbSchema,
  buildFaqPageSchema,
  buildLanguageAlternates,
} from "@/lib/seo";

type Props = { params: Promise<{ lang: string }> };

const PATH = "/50-dinge-ausmisten";
const PDF = "/checklists/de/50-dinge-ausmisten.pdf";
const PREVIEW = "/checklists/de/50-dinge-ausmisten.webp";

const faqs = [
  {
    question: "Warum eignen sich 50 konkrete Dinge besonders gut zum Start?",
    answer:
      "Viele scheitern beim Ausmisten an emotionalen Erinnerungsstücken. Diese Liste setzt bewusst auf einfaches Warmausmisten: abgelaufene Vorräte, einzelne Socken, leere Kartons und doppelte Küchenhelfer. So siehst du in 10 bis 15 Minuten schnelle Erfolge ohne Entscheidungsmüdigkeit.",
  },
  {
    question: "Muss ich alle 50 Dinge an einem Tag ausmisten?",
    answer:
      "Nein. Drucke die Checkliste aus und hake einfach ab, was dir im Alltag begegnet – zum Beispiel heute 10 Punkte in der Küche und am Wochenende 10 im Bad. Schon eine halbe Liste macht Schubladen und Schränke spürbar leerer.",
  },
  {
    question: "Wie nutze ich die 4-Kisten-Methode beim Ausmisten?",
    answer:
      "Stelle dir vier Behälter oder Beutel bereit: Behalten, Spenden/Verschenken, Verkaufen und Entsorgen. Setze für Verkaufssachen eine Frist von zwei Wochen und bringe Müll und Spenden direkt weg, damit nichts im Flur liegen bleibt.",
  },
  {
    question: "Ist die PDF-Checkliste wirklich kostenlos und ohne Anmeldung?",
    answer:
      "Ja. Du kannst die 2-seitige A4-Checkliste sofort herunterladen und ausdrucken, ganz ohne Konto oder E-Mail-Adresse.",
  },
];

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  if ((await params).lang !== "de") notFound();
  return {
    title: "50 Dinge sofort ausmisten: Kostenlose Checkliste (PDF)",
    description:
      "50 Dinge, die du sofort ausmisten kannst – von Küche bis Kramschublade. Mit kostenloser A4-PDF-Checkliste zum Ausdrucken und Abhaken ohne Anmeldung.",
    alternates: buildLanguageAlternates("de", PATH),
    openGraph: {
      images: [{ url: PREVIEW, width: 960, height: 1358 }],
    },
  };
}

export default async function De50DingeAusmistenPage({ params }: Props) {
  if ((await params).lang !== "de") notFound();

  return (
    <main className="min-h-screen bg-[#f3f4ec] px-5 pb-20 pt-24 text-[#1a1c18] md:px-8">
      <JsonLd data={buildFaqPageSchema(faqs)} />
      <JsonLd
        data={buildBreadcrumbSchema("de", [
          { name: "Startseite", path: "/" },
          { name: "Ausmisten-Checkliste", path: "/declutter-checklist" },
          { name: "50 Dinge sofort ausmisten", path: PATH },
        ])}
      />
      <div className="mx-auto flex max-w-6xl flex-col gap-8">
        <section className="rounded-[2rem] bg-white px-6 py-10 shadow-sm ring-1 ring-black/5 md:px-10 md:py-14">
          <p className="text-xs font-bold uppercase tracking-widest text-[#59615d]">
            Warmausmisten · Kostenlose A4-Checkliste · Ohne Anmeldung
          </p>
          <h1 className="mt-3 max-w-4xl text-4xl font-bold tracking-[-0.05em] text-[#002d1c] md:text-6xl">
            50 Dinge, die du sofort ausmisten kannst
          </h1>
          <p className="mt-5 max-w-3xl text-lg leading-8 text-[#414844]">
            Keine schweren Grundsatzentscheidungen, kein ausgeräumter Kleiderschrank
            auf dem Bett: Diese 50 typischen Staubfänger lassen sich in wenigen Minuten
            ohne Reue aussortieren – ideal für den schnellen Einstieg.
          </p>
          <div className="mt-7 flex flex-wrap items-center gap-4">
            <ChecklistPdfLink
              href={PDF}
              area="50-dinge-ausmisten"
              locale="de"
              source="article"
              className="rounded-full bg-[#002d1c] px-6 py-3 text-sm font-bold text-white transition hover:bg-[#335748]"
            >
              Checkliste als PDF herunterladen (2 Seiten A4)
            </ChecklistPdfLink>
            <Link
              href="/de/declutter-checklist"
              className="rounded-full bg-[#dcebdd] px-6 py-3 text-sm font-bold text-[#002d1c] transition hover:bg-[#cbdcce]"
            >
              Zur kompletten Raum-Checkliste →
            </Link>
          </div>
        </section>

        <section className="grid gap-8 rounded-[2rem] bg-white px-6 py-8 shadow-sm ring-1 ring-black/5 md:grid-cols-[260px_1fr] md:items-start md:px-8">
          <Image
            src={PREVIEW}
            alt="Vorschau der druckbaren Checkliste: 50 Dinge, die du sofort ausmisten kannst"
            width={960}
            height={1358}
            sizes="(min-width: 768px) 260px, 80vw"
            className="mx-auto h-auto w-full max-w-[260px] rounded-sm shadow-md"
          />
          <div>
            <h2 className="text-2xl font-bold tracking-[-0.04em] text-[#002d1c] md:text-3xl">
              So funktioniert die 50-Dinge-Challenge ohne Frust
            </h2>
            <p className="mt-3 text-base leading-7 text-[#414844]">
              Statt die ganze Wohnung auf einmal umzukrempeln, gehst du mit einem
              Müllbeutel und einer Spendenkiste durch deine Räume und sammelst
              gezielt Dinge ein, die du garantiert nicht vermissen wirst.
            </p>
            <ul className="mt-5 grid gap-3 sm:grid-cols-2">
              <li className="rounded-2xl bg-[#f9faf2] px-4 py-3 text-sm leading-6 text-[#414844]">
                <strong className="text-[#002d1c]">1. 3-Sekunden-Regel:</strong>{" "}
                Wenn dein erster Gedanke „liegt nur im Weg“ ist, kommt es weg.
              </li>
              <li className="rounded-2xl bg-[#f9faf2] px-4 py-3 text-sm leading-6 text-[#414844]">
                <strong className="text-[#002d1c]">2. 4-Kisten-Methode:</strong>{" "}
                Behalten, Spenden, Verkaufen (max. 2 Wochen Frist), Entsorgen.
              </li>
              <li className="rounded-2xl bg-[#f9faf2] px-4 py-3 text-sm leading-6 text-[#414844]">
                <strong className="text-[#002d1c]">3. Timer auf 15 Minuten:</strong>{" "}
                Lieber zehn Punkte wirklich erledigen als erschöpft abbrechen.
              </li>
              <li className="rounded-2xl bg-[#f9faf2] px-4 py-3 text-sm leading-6 text-[#414844]">
                <strong className="text-[#002d1c]">4. Sofort rausbringen:</strong>{" "}
                Müll noch heute entsorgen, Spenden direkt ins Auto oder in den Flur mit Abgabetermin.
              </li>
            </ul>
          </div>
        </section>

        <section className="rounded-[2rem] bg-white px-6 py-8 shadow-sm ring-1 ring-black/5 md:px-8">
          <h2 className="text-2xl font-bold tracking-[-0.04em] text-[#002d1c] md:text-3xl">
            Die komplette Liste: 50 Dinge zum sofort Ausmisten
          </h2>
          <div className="mt-6 grid gap-6 md:grid-cols-2">
            {de50DingeCategories.map((category) => (
              <article
                key={category.heading}
                className="rounded-[1.5rem] bg-[#f9faf2] p-5"
              >
                <h3 className="text-lg font-bold text-[#002d1c]">
                  {category.heading}
                </h3>
                <ul className="mt-3 space-y-2 text-sm leading-6 text-[#414844]">
                  {category.items.map((item) => (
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
        </section>

        <section className="rounded-[2rem] bg-white px-6 py-8 shadow-sm ring-1 ring-black/5 md:px-8">
          <h2 className="text-2xl font-bold tracking-[-0.04em] text-[#002d1c] md:text-3xl">
            Häufige Fragen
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
            Weiter geht&apos;s: Raum für Raum ausmisten
          </h2>
          <ul className="mt-5 grid gap-3 text-sm font-semibold md:grid-cols-3 md:text-base">
            <li>
              <Link
                href="/de/declutter-checklist"
                className="block rounded-2xl bg-white/85 px-4 py-3 text-[#002d1c] hover:bg-white"
              >
                → Wohnung ausmisten Checkliste (11 Bereiche)
              </Link>
            </li>
            <li>
              <Link
                href="/de/kleiderschrank-ausmisten"
                className="block rounded-2xl bg-white/85 px-4 py-3 text-[#002d1c] hover:bg-white"
              >
                → Kleiderschrank ausmisten Anleitung
              </Link>
            </li>
            <li>
              <Link
                href="/de"
                className="block rounded-2xl bg-white/85 px-4 py-3 text-[#002d1c] hover:bg-white"
              >
                → Alle deutschen Ausmisten-Hilfen
              </Link>
            </li>
          </ul>
        </section>
      </div>
    </main>
  );
}
