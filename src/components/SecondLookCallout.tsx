import Link from "next/link";
import type { Locale } from "@/i18n/config";

type SupportedLocale = "en" | "zh" | "ja";

const copyByLocale: Record<
  SupportedLocale,
  {
    eyebrow: string;
    title: string;
    body: string;
    bullets: string[];
    cta: string;
  }
> = {
  en: {
    eyebrow: "Second Look · Digital Maybe Box",
    title: "Can't decide yet? Photograph it and let time do the work",
    body: "You don't have to force a yes or no today. Use Second Look to snap a photo, write down the story behind the item, and set a 30-to-90-day revisit date. When the reminder arrives, the decision feels lighter.",
    bullets: [
      "Save the photo & memory without storing the physical clutter",
      "Turn vague 'maybe boxes' into dated, low-stress check-ins",
      "Free to try—built for sentimental items, gifts, and keepsakes",
    ],
    cta: "Try Second Look Decision Guide →",
  },
  zh: {
    eyebrow: "Second Look · 线上待定盒",
    title: "实在丢不掉？先拍照留念，把决定交给时间",
    body: "面对有感情的物品，不必逼自己今天立刻做决定。用 Second Look 给物品拍张照、记下背后的故事，再设一个 30~90 天的回看日期——到期再看，往往就能轻松放手。",
    bullets: [
      "把回忆和故事留下来，不必用家里空间替感情买单",
      "把越堆越满的「保留箱」变成有期限的清晰清单",
      "专为纪念品、礼物和纠结物品设计",
    ],
    cta: "打开 Second Look 去留指南 →",
  },
  ja: {
    eyebrow: "Second Look · デジタル保留ボックス",
    title: "どうしても捨てられない時は、写真に残して期限を決める",
    body: "思い出の品を今日ムリに決断する必要はありません。Second Look で写真を撮り、まつわる記憶をメモして 30〜90 日後の見直し日を設定しておくと、時間をおいた後に驚くほどラクに判断できます。",
    bullets: [
      "物ではなく「写真とストーリー」として思い出を残せる",
      "開かずの「保留ボックス」を期限つきで管理できる",
      "もらい物・手紙・記念品など迷う物のために設計",
    ],
    cta: "Second Look 判断ガイドを開く →",
  },
};

export default function SecondLookCallout({ locale }: { locale: Locale }) {
  const key: SupportedLocale =
    locale === "zh" || locale === "ja" ? locale : "en";
  const copy = copyByLocale[key];

  return (
    <section className="rounded-[2rem] border border-[#cde0d1] bg-[#edf5ee] px-6 py-8 shadow-sm md:px-8">
      <p className="text-[11px] font-black uppercase tracking-[0.2em] text-[#2b694d]">
        {copy.eyebrow}
      </p>
      <h2 className="mt-2 text-2xl font-bold tracking-[-0.04em] text-[#002d1c] md:text-3xl">
        {copy.title}
      </h2>
      <p className="mt-3 max-w-3xl text-base leading-7 text-[#335748]">
        {copy.body}
      </p>
      <ul className="mt-4 grid gap-2.5 text-sm leading-6 text-[#28473a] md:grid-cols-3">
        {copy.bullets.map((bullet) => (
          <li key={bullet} className="rounded-2xl bg-white/85 px-4 py-3">
            {bullet}
          </li>
        ))}
      </ul>
      <div className="mt-6">
        <Link
          href={`/${key}/decluttering-decision-guide`}
          className="inline-flex items-center rounded-full bg-[#002d1c] px-6 py-3 text-sm font-bold text-white transition hover:bg-[#335748]"
        >
          {copy.cta}
        </Link>
      </div>
    </section>
  );
}
