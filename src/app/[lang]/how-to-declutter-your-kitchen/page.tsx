import type { Metadata } from "next";
import ChecklistDownloadButton from "@/components/ChecklistDownloadButton";
import Link from "next/link";
import { notFound } from "next/navigation";
import RoomDecisionGuide from "@/components/RoomDecisionGuide";
import { defaultLocale, isValidLocale } from "@/i18n/config";
import { buildLanguageAlternates } from "@/lib/seo";

type Props = { params: Promise<{ lang: string }> };

type GuideCopy = {
  title: string;
  description: string;
  eyebrow: string;
  heroTitle: string;
  heroSubtitle: string;
  introTitle: string;
  introBody: string;
  stepsTitle: string;
  steps: Array<[string, string]>;
  removeTitle: string;
  removeItems: string[];
  emotionTitle: string;
  emotionBody: string;
  toolTitle: string;
  toolDesc: string;
  toolPage: string;
  mistakesTitle?: string;
  mistakes: string[];
  keepTitle?: string;
  keepBody?: string;
  quickResetTitle?: string;
  quickResetSteps: string[];
  faqTitle?: string;
  faqs: Array<[string, string]>;
  blockersTitle?: string;
  blockersBody?: string;
  relatedTitle?: string;
  relatedIntro?: string;
  relatedLinks?: Array<{ href: string; label: string }>;
};

function getCopy(locale: string): GuideCopy {
  if (locale === "zh") {
    return {
      title: "如何整理厨房 | 厨房断舍离分步骤指南 | DeclutterYourHome",
      description:
        "学习如何整理厨房，先清掉过期食品、重复工具、闲置小家电和失控的抽屉，让做饭、备餐和收纳都更轻松。",
      eyebrow: "厨房整理指南",
      heroTitle: "如何整理厨房，又不让做饭变麻烦",
      heroSubtitle:
        "厨房整理最怕走向另一个极端：台面变干净了，但真正做饭时却更不顺手。有效的厨房断舍离，不是把东西全藏起来，而是清掉过期、重复和几乎不用的部分，让常用流程更流畅。",
      introTitle: "厨房杂乱通常来自“以后可能会用”",
      introBody:
        "厨房很容易积累不会立刻坏掉、却一直在占地方的东西：多年没碰的调味料、重复的小工具、配不成套的保鲜盒、留着备用却从来没用上的玻璃罐、已经不顺手的小家电。厨房整理最有效的切入点，不是重新设计系统，而是先让真实会被使用的东西更容易拿到。",
      stepsTitle: "整理厨房的 7 个步骤",
      steps: [
        ["1. 先扔掉明显不能再吃或再用的东西", "先处理过期食品、发霉食材、失去风味的香料、坏掉的保鲜盒和破损餐具。厨房最容易有一批可以直接清掉的东西。"],
        ["2. 清一轮冰箱、食品柜和调味区", "把相似东西放到一起看，你会更快发现重复购买、快过期和根本没人会吃的东西。"],
        ["3. 把重复工具和赠品餐具挑出来", "多余的量杯、刮刀、开瓶器、赠品杯子和一次性餐具，通常比你想象中更占抽屉和橱柜空间。"],
        ["4. 重新判断小家电是否真的值得留下", "电饭煲、空气炸锅、搅拌机、榨汁机，不是拥有过就必须继续留着。留下高频使用的，处理长期闲置的。"],
        ["5. 解决保鲜盒和锅具这两类最容易失控的区域", "不成套、盖子对不上、已经变形染色的保鲜盒，以及不顺手、生锈、难清洗的锅具，都会持续制造做饭阻力。"],
        ["6. 把台面只留给高频且必要的东西", "厨房台面不是仓库。只留下每天或每周都真的会用的物品，其他尽量归位，让备餐空间重新出现。"],
        ["7. 按做饭流程重新归位", "常用餐具、调味料、刀具和备餐工具，应该靠近真正使用它们的位置。厨房越贴近动线，越容易保持整洁。"],
      ],
      removeTitle: "厨房最该先清掉的东西",
      removeItems: [
        "过期或不会再吃的食品",
        "失去风味的香料和调味料",
        "不成套的保鲜盒和盖子",
        "重复的小工具和赠品杯子",
        "长期闲置的小家电",
        "缺口、变形或不好用的餐具锅具",
      ],
      emotionTitle: "好的厨房，不是东西少，而是动作更顺",
      emotionBody:
        "厨房整理的目标不是做成样板厨房，而是让你在真正饿、忙、赶时间的时候，也能更容易拿到需要的东西。很多厨房压力，并不是来自做饭本身，而是来自找不到、放不下、台面总被占住。把这些摩擦减掉，厨房自然会更轻松。",
      toolTitle: "现在就开始厨房清单",
      toolDesc:
        "打开厨房互动清单后，你可以勾选任务、添加项目并保存进度。先完成一个抽屉或一层柜格，再决定是否继续。",
      toolPage: "打开厨房清单功能页",
      mistakesTitle: "厨房整理里最常见的错误",
      mistakes: [
        "只清台面，不去处理橱柜和抽屉里的溢出",
        "因为花过钱，就长期保留几乎不用的小家电",
        "先买收纳用品，再面对过期食品和重复工具",
        "把厨房当仓库，而不是做饭和备餐的工作区",
      ],
      keepTitle: "厨房最该留在手边的东西",
      keepBody:
        "最顺手的位置应该留给真实一周里高频使用的东西：常用餐具、备餐工具、主力锅具、正在轮换的调味料和油。那些只是“可能会用”的器具、赠品杯和重复工具，不值得抢占做饭动线。",
      quickResetTitle: "15 分钟厨房复位法",
      quickResetSteps: [
        "丢掉明显过期的食品、调味料和台面垃圾",
        "把重复的杯子、保鲜盒和小工具先集中到一处",
        "只选一个问题区完成：冰箱一层、食品柜一格或一个抽屉",
        "把真正这周会用到的东西放回最顺手的位置",
      ],
      faqTitle: "厨房整理常见问题",
      faqs: [
        ["厨房最该先从哪里开始？", "从过期食品、重复保鲜盒和拥挤台面开始。这三块最容易立刻创造空间，也最直接影响做饭体验。"],
        ["台面是不是越空越好？", "不是。台面应该只留真正高频的日常必需品，目标是留出备餐空间，而不是把所有东西都藏起来。"],
        ["小家电该留多少在外面？", "只留那些你足够常用、收起来反而会影响真实做饭流程的。其他电器要么进柜，要么离开。"],
      ],
      blockersTitle: "厨房整理的情绪卡点",
      blockersBody:
        "厨房虽然看起来是功能性最强的房间，但情绪卡点一点不少：礼物锅具的负罪感（\"是 ta 送的，扔了不好\"）、过期但 \"以防万一\" 的香料、参加过烹饪潮流买的专用电器、某段关系里两个人的厨具混在一起。这些杂物的存在，不是因为你需要它们，而是因为决定它们的去留要消耗决策精力。先承认这一点，再带着 \"用，或者放手\" 的角度走一遍——多数会一直被 \"以后再说\" 的东西，都可以现在就放手。",
      relatedTitle: "相关阅读",
      relatedIntro: "想拓展到房间外的话题：",
      relatedLinks: [
        { href: "/adhd-cleaning-checklist", label: "ADHD 友好的家务清单" },
        { href: "/how-to-declutter-your-bathroom", label: "如何整理浴室" },
        { href: "/how-to-declutter-your-home-office", label: "如何整理家庭办公室" },
        { href: "/things-to-stop-buying", label: "10 件该停止买的东西" },
      ],
    };
  }

  if (locale === "ja") {
    return {
      title: "キッチンの片付け方 | ステップで進めるキッチン整理ガイド | DeclutterYourHome",
      description:
        "賞味期限切れの食品、重複した道具、散らかったカウンター、使っていない小型家電を見直して、料理しやすいキッチンに整える方法を紹介します。",
      eyebrow: "キッチンガイド",
      heroTitle: "料理しにくくせずにキッチンを片付ける方法",
      heroSubtitle:
        "よいキッチンの片付けは、毎日の料理を面倒にするものではなく、むしろ楽にするものです。期限切れの食品、重複した道具、カウンターのあふれを減らして、下ごしらえ、片付け、食事の流れをスムーズに戻しましょう。",
      introTitle: "キッチンの散らかりは作業の流れの乱れとして表れやすい",
      introBody:
        "キッチンの散らかりはたいてい偶然ではありません。いつか使うかもしれないスパイス、重複した調理グッズ、自分で選んでいないマグ、ふたのない容器、容器のないふた、一時は便利だったけれど今は邪魔な家電。強いリセットは、料理する・洗う・しまうという本来の作業の流れを守るところから始まります。",
      stepsTitle: "キッチンを片付ける 7 つのステップ",
      steps: [
        ["1. 明らかに期限切れ・破損・使用不可の物を捨てる", "賞味期限切れの食品、風味の抜けたスパイス、傷んだ食材、壊れた保存容器、欠けた食器から始めます。キッチンには最初に減らせる、明らかに不要な物がたくさんあります。"],
        ["2. 食品庫・冷蔵庫・調味料ゾーンをリセットする", "似た物をまとめると、重複、期限が近い食品、勢いで買ったままの物がすぐ見えてきます。"],
        ["3. 重複した調理グッズとおまけの食器を減らす", "予備の計量カップ、スパチュラ、缶切り、ノベルティのマグ、使い捨てカトラリーは、価値以上に引き出しや戸棚を埋めがちです。"],
        ["4. 小型家電を正直に見直す", "炊飯器、ノンフライヤー、ミキサー、ジューサーは、定期的に使うことでスペースを正当化できる物です。そうでないなら収納コストの高い散らかりです。"],
        ["5. 散らかりやすい 2 か所を整える", "保存容器と調理器具は特に乱れやすい場所です。合わないふた、ゆがんだプラスチック、さびた鍋、洗いにくい道具は料理を面倒にします。"],
        ["6. カウンターは本当に毎日使う物のために空ける", "カウンターはあふれた物の置き場ではなく作業面です。毎日の料理や習慣を支える物だけを残しましょう。"],
        ["7. 料理の流れに合わせて戻す", "調理器具、スパイス、下ごしらえ道具、食器は、実際に使う位置の近くに置きます。動きに合ったキッチンほど維持しやすくなります。"],
      ],
      removeTitle: "キッチンで最初に減らしたいもの",
      removeItems: [
        "期限切れ、またはもう食べない食品",
        "風味が抜けたスパイスや調味料",
        "そろっていない保存容器とふた",
        "重複した調理グッズやノベルティのマグ",
        "何か月も使っていない小型家電",
        "欠けた・ゆがんだ・さびた・使いにくい調理器具",
      ],
      emotionTitle: "よいキッチンは個性ではなく摩擦を減らす",
      emotionBody:
        "落ち着くキッチンは、必ずしもミニマルに見える必要はありません。必要なのは摩擦が少ないことです。カウンターが広く、引き出しがすっと閉まり、実際に使う食材が見えるだけで、料理はかなり消耗しにくくなります。勝ち筋は『少なく持つこと』そのものではなく、日常生活をよりスムーズに支えるキッチンに戻すことです。",
      mistakesTitle: "キッチンの片付けでよくある失敗",
      mistakes: [
        "戸棚や引き出しのあふれを直さず、カウンターだけ片付ける",
        "高かったという理由で、ほとんど使わない家電を残す",
        "期限切れ食品を捨てずに先に収納する",
        "キッチンを作業する部屋ではなく物置として扱う",
      ],
      keepTitle: "キッチンで手の届きやすい場所に置くべきもの",
      keepBody:
        "普段の 1 週間で実際に使う物を、必要な場所の近くに置きましょう。毎日使う食器は食洗機や水切りの近く、下ごしらえ道具は主な作業面の近く、よく使う油・スパイス・調理器具はコンロの近く。理想の流れではなく、現実の習慣に一等地を渡すのがコツです。",
      quickResetTitle: "15 分でキッチンを片付ける方法",
      quickResetSteps: [
        "期限切れ食品を捨て、カウンターの明らかなゴミを片付ける",
        "重複したマグ、調理器具、保存容器を一か所に集める",
        "冷蔵庫、食品庫の棚、カトラリー引き出しのどれか 1 つを終わらせる",
        "今週の料理を支える物だけを戻す",
      ],
      faqTitle: "キッチンの片付けのよくある質問",
      faqs: [
        ["キッチンはどれくらいの頻度で片付けるべき？", "毎週の軽いリセットと、数か月ごとの少し深い見直しのほうが、大掃除を待つより維持しやすいです。"],
        ["散らかったキッチンはどこから始めるのが早い？", "期限切れ食品、重複した保存容器、混んだカウンターからです。この 3 か所が一番早く見た目を変えます。"],
        ["小型家電はいくつまでカウンターに置いていい？", "しまうと実際の作業が遅くなるほど頻繁に使う物だけです。それ以外は戸棚のスペースを取る価値があるか、手放すかを決めましょう。"],
      ],
      toolTitle: "キッチンチェックリストから始める",
      toolDesc:
        "キッチンチェックリストのページで、項目のチェック、追加、進捗の保存ができます。まず引き出し一つ、または棚一段から始めましょう。",
      toolPage: "キッチンチェックリストのページを開く",
      blockersTitle: "キッチンの散らかりの奥にある感情的なつまずき",
      blockersBody:
        "キッチンは機能的な部屋に見えても、感情の残りはしっかりあります。もらい物の鍋への罪悪感、いつか使うかもしれないと残したスパイス、料理ブームの時期に買った用途が一つだけの家電、過去の関係から残ったキッチン用品。必要だから残っているのではなく、決めること自体が決断疲れだから残っているのです。まずその感情を言語化し、それから『使うか、手放すか』を当ててください。過去 12 か月で出番がなかった物は、次の 12 か月でも出番がない可能性が高いです。",
      relatedTitle: "関連ガイド",
      relatedIntro: "部屋の外まで整えたいなら：",
      relatedLinks: [
        { href: "/adhd-cleaning-checklist", label: "ADHD フレンドリーな掃除チェックリスト" },
        { href: "/how-to-declutter-your-bathroom", label: "浴室の片付け方" },
        { href: "/how-to-declutter-your-home-office", label: "ホームオフィスの片付け方" },
        { href: "/things-to-stop-buying", label: "clutter-free な家のために買うのをやめたい 10 のもの" },
      ],
    };
  }

  return {
    title: "How to Declutter Your Kitchen | Step-by-Step Kitchen Guide | DeclutterYourHome",
    description:
      "Declutter your kitchen one zone at a time. Decide what to keep, donate, or discard with checks for food containers, mugs, pantry food, utensils, and appliances.",
    eyebrow: "Kitchen Guide",
    heroTitle: "How to Declutter Your Kitchen Without Making Cooking Harder",
    heroSubtitle:
      "A good kitchen declutter should make everyday cooking easier, not turn the room into a showroom. The goal is to remove expired food, duplicate tools, and counter overflow so prep, cleanup, and meal routines feel smoother.",
    introTitle: "Kitchen clutter is usually workflow clutter",
    introBody:
      "Kitchen clutter is rarely random. It usually builds around decision delays: spices you might use someday, duplicate gadgets, mugs you did not choose, lids without containers, containers without lids, and appliances that once felt helpful but now sit in the way. The strongest kitchen reset starts by protecting the real workflow of cooking, cleaning, and putting groceries away.",
    stepsTitle: "How to declutter your kitchen in 7 steps",
    steps: [
      ["1. Remove spoiled food and unusable items", "Start with obvious rubbish, spoiled ingredients, damaged containers, and chipped tableware. Follow food storage and safety instructions; a best-before quality date is not the same as a safety-related use-by date."],
      ["2. Reset the pantry, fridge, and seasoning zones", "Group similar items together so duplicates, near-expired food, and wishful purchases become visible fast."],
      ["3. Remove duplicate gadgets and freebie tableware", "Extra measuring cups, spatulas, can openers, promo mugs, and disposable utensils quietly fill drawers and cabinets without adding much value."],
      ["4. Reassess small appliances against real needs", "Consider frequency of use, seasonal cooking, accessibility, and other household users. Keep an occasional-use appliance if it still serves a useful purpose; offer unwanted working ones with their parts."],
      ["5. Fix the two chaos magnets: containers and cookware", "Mismatched food containers, missing lids, warped plastic, rusty pans, and tools that are annoying to clean all make the kitchen harder to use."],
      ["6. Keep the counters for true daily essentials", "Counters are work surfaces, not overflow storage. Leave out only what supports regular cooking or daily routines."],
      ["7. Put things back by cooking workflow", "Utensils, spices, prep tools, and dishes should live close to where you actually use them. A kitchen that matches your movement is easier to maintain."],
    ],
    removeTitle: "What to declutter from your kitchen first",
    removeItems: [
      "Spoiled food and food you will not use, following label guidance",
      "Spices and condiments with no flavor left",
      "Mismatched storage containers and lids",
      "Duplicate gadgets and freebie mugs",
      "Unwanted small appliances, after checking with other users",
      "Chipped, warped, rusty, or annoying cookware",
    ],
    emotionTitle: "A better kitchen reduces friction, not personality",
    emotionBody:
      "A good kitchen does not need to look minimal to feel calm. It needs less friction. When the counters are clearer, the drawers close easily, and the ingredients you actually use are visible, cooking becomes less draining. The win is not fewer possessions for its own sake. The win is a kitchen that supports real life more smoothly.",
    mistakesTitle: "Common kitchen decluttering mistakes",
    mistakes: [
      "Clearing the counters without fixing what is overflowing inside cabinets and drawers",
      "Keeping appliances because they were expensive, even though they are rarely used",
      "Organizing expired food instead of removing it first",
      "Treating the kitchen like storage instead of a working room",
    ],
    keepTitle: "What should stay within easy reach in a kitchen",
    keepBody:
      "Keep the things you use in a normal week closest to where they are needed: your everyday dishes near the dishwasher or drying area, prep tools near the main work surface, and your most-used oils, spices, and utensils near the stove. Prime access should go to real habits, not idealized routines.",
    quickResetTitle: "How to declutter your kitchen in 15 minutes",
    quickResetSteps: [
      "Remove spoiled food according to label guidance and clear obvious trash",
      "Gather duplicate mugs, utensils, and containers into one place",
      "Choose one problem zone to finish: fridge, pantry shelf, or utensil drawer",
      "Put everyday items within reach and give occasional-use keepers a separate home",
    ],
    faqTitle: "Kitchen decluttering FAQ",
    faqs: [
      ["How often should you declutter a kitchen?", "A light reset every week and a deeper declutter every few months usually works better than waiting for one huge overhaul."],
      ["What is the fastest place to start in a messy kitchen?", "Start with expired food, duplicate containers, and crowded counters. Those three areas usually create the fastest visible change."],
      ["How many small appliances should stay on the counter?", "Only the ones you use often enough that putting them away would slow down a real routine. Everything else should earn cabinet space or leave."],
      ["How do you declutter food storage containers?", "Match lids to bases after checking the dishwasher and other cupboards. Keep intact sets in useful sizes, offer unwanted usable sets, and check local disposal rules for damaged or unmatched pieces."],
      ["How many mugs and dishes should you keep?", "Use household size, washing frequency, and actual guests as your starting point. There is no universal number. Keep accessible or adapted items and ask before removing shared belongings."],
    ],
    toolTitle: "Start with the kitchen checklist",
    toolDesc:
      "Open the dedicated kitchen checklist to check off tasks, add your own items, and save progress. Start with the drawer or shelf you just reviewed rather than trying to finish the whole room at once.",
    toolPage: "Open the Kitchen Checklist page",
    blockersTitle: "The emotional blockers behind kitchen clutter",
    blockersBody:
      "Gift cookware, expensive gadgets, and shared possessions can make decisions harder. Identify whether the item meets a current need, has personal meaning, or belongs to someone else. Low use alone does not make it worthless: seasonal cooking and accessibility needs matter too. Review your own unwanted items first, ask before changing shared sets, and leave difficult decisions for a smaller follow-up session.",
    relatedTitle: "Related guides",
    relatedIntro: "Pair this room reset with broader habit changes:",
    relatedLinks: [
      { href: "/adhd-cleaning-checklist", label: "ADHD-friendly cleaning checklist" },
      { href: "/how-to-declutter-your-bathroom", label: "How to declutter your bathroom" },
      { href: "/how-to-declutter-your-home-office", label: "How to declutter your home office" },
      { href: "/things-to-stop-buying", label: "10 things to stop buying for a clutter-free home" },
    ],
  };
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { lang } = await params;
  if (!isValidLocale(lang) || lang === "es") return {};
  const locale = isValidLocale(lang) ? lang : defaultLocale;
  const copy = getCopy(locale);

  return {
    title: copy.title,
    description: copy.description,
    alternates: buildLanguageAlternates(locale, "/how-to-declutter-your-kitchen"),
  };
}

export default async function KitchenPage({ params }: Props) {
  const { lang } = await params;
  if (!isValidLocale(lang) || lang === "es") notFound();
  const locale = isValidLocale(lang) ? lang : defaultLocale;
  const copy = getCopy(locale);

  return (
    <main className="min-h-screen bg-[#f3f4ec] px-5 pb-20 pt-24 text-[#1a1c18] md:px-8">
      <div className="mx-auto flex max-w-6xl flex-col gap-8">
        <section className="rounded-[2rem] bg-white px-6 py-10 shadow-sm ring-1 ring-black/5 md:px-10 md:py-14">
          <p className="text-[11px] font-black uppercase tracking-[0.22em] text-[#59615d]">
            {copy.eyebrow}
          </p>
          <h1 className="mt-3 max-w-4xl text-4xl font-bold tracking-[-0.05em] text-[#002d1c] md:text-6xl">
            {copy.heroTitle}
          </h1>
          <p className="mt-5 max-w-3xl text-base leading-7 text-[#414844] md:text-lg md:leading-8">
            {copy.heroSubtitle}
          </p>
          <div className="mt-8 flex flex-wrap gap-3 text-sm font-semibold">
            <ChecklistDownloadButton slug="kitchen" locale={locale} />
            <Link
              href={`/${locale}/declutter-checklist/kitchen`}
              className="rounded-full bg-[#002d1c] px-5 py-3 text-white"
            >
              {copy.toolPage}
            </Link>
            {locale === "en" && (
              <Link href="#item-decisions" className="rounded-full bg-[#dcebdd] px-5 py-3 text-[#002d1c]">
                What to keep, donate, or discard
              </Link>
            )}
          </div>
        </section>

        <section className="grid gap-8 lg:grid-cols-[1.2fr_0.8fr]">
          <article className="rounded-[2rem] bg-white px-6 py-8 shadow-sm ring-1 ring-black/5 md:px-8">
            <h2 className="text-2xl font-bold tracking-[-0.04em] text-[#002d1c] md:text-3xl">
              {copy.introTitle}
            </h2>
            <p className="mt-4 text-base leading-7 text-[#414844]">
              {copy.introBody}
            </p>
          </article>

          <aside className="rounded-[2rem] bg-[#dcebdd] px-6 py-8 shadow-sm ring-1 ring-black/5 md:px-8">
            <h2 className="text-2xl font-bold tracking-[-0.04em] text-[#002d1c] md:text-3xl">
              {copy.removeTitle}
            </h2>
            <ul className="mt-5 space-y-3 text-sm leading-6 text-[#335748]">
              {copy.removeItems.map((item) => (
                <li key={item} className="rounded-2xl bg-white/70 px-4 py-3">
                  {item}
                </li>
              ))}
            </ul>
          </aside>
        </section>

        {locale === "en" && <RoomDecisionGuide room="kitchen" />}

        <section className="rounded-[2rem] bg-white px-6 py-8 shadow-sm ring-1 ring-black/5 md:px-8">
          <h2 className="text-2xl font-bold tracking-[-0.04em] text-[#002d1c] md:text-3xl">
            {copy.stepsTitle}
          </h2>
          <div className="mt-6 space-y-5">
            {copy.steps.map(([title, body]) => (
              <div key={title} className="rounded-[1.5rem] bg-[#f9faf2] px-5 py-5">
                <h3 className="text-lg font-bold text-[#002d1c]">{title}</h3>
                <p className="mt-2 text-sm leading-6 text-[#414844] md:text-base md:leading-7">
                  {body}
                </p>
              </div>
            ))}
          </div>
        </section>

        <section className="rounded-[2rem] bg-[#fff4df] px-6 py-8 shadow-sm ring-1 ring-black/5 md:px-8">
          <h2 className="text-2xl font-bold tracking-[-0.04em] text-[#573611] md:text-3xl">
            {copy.emotionTitle}
          </h2>
          <p className="mt-4 max-w-4xl text-base leading-7 text-[#7a5228]">
            {copy.emotionBody}
          </p>
        </section>

        {copy.mistakes.length > 0 && copy.mistakesTitle && (
          <section className="grid gap-8 lg:grid-cols-[0.95fr_1.05fr]">
            <article className="rounded-[2rem] bg-white px-6 py-8 shadow-sm ring-1 ring-black/5 md:px-8">
              <h2 className="text-2xl font-bold tracking-[-0.04em] text-[#002d1c] md:text-3xl">
                {copy.mistakesTitle}
              </h2>
              <ul className="mt-5 space-y-3 text-sm leading-6 text-[#414844] md:text-base">
                {copy.mistakes.map((item) => (
                  <li key={item} className="rounded-2xl bg-[#f9faf2] px-4 py-3">
                    {item}
                  </li>
                ))}
              </ul>
            </article>

            {copy.keepTitle && copy.keepBody && (
              <aside className="rounded-[2rem] bg-[#dcebdd] px-6 py-8 shadow-sm ring-1 ring-black/5 md:px-8">
                <h2 className="text-2xl font-bold tracking-[-0.04em] text-[#002d1c] md:text-3xl">
                  {copy.keepTitle}
                </h2>
                <p className="mt-4 text-base leading-7 text-[#335748]">
                  {copy.keepBody}
                </p>
              </aside>
            )}
          </section>
        )}

        {copy.quickResetSteps.length > 0 && copy.quickResetTitle && (
          <section className="rounded-[2rem] bg-white px-6 py-8 shadow-sm ring-1 ring-black/5 md:px-8">
            <h2 className="text-2xl font-bold tracking-[-0.04em] text-[#002d1c] md:text-3xl">
              {copy.quickResetTitle}
            </h2>
            <ol className="mt-6 space-y-3 text-sm leading-6 text-[#414844] md:text-base">
              {copy.quickResetSteps.map((step) => (
                <li key={step} className="rounded-[1.5rem] bg-[#f9faf2] px-5 py-4">
                  {step}
                </li>
              ))}
            </ol>
          </section>
        )}

        {copy.faqs.length > 0 && copy.faqTitle && (
          <section className="rounded-[2rem] bg-white px-6 py-8 shadow-sm ring-1 ring-black/5 md:px-8">
            <h2 className="text-2xl font-bold tracking-[-0.04em] text-[#002d1c] md:text-3xl">
              {copy.faqTitle}
            </h2>
            <div className="mt-6 space-y-4">
              {copy.faqs.map(([question, answer]) => (
                <div key={question} className="rounded-[1.5rem] bg-[#f9faf2] px-5 py-5">
                  <h3 className="text-lg font-bold text-[#002d1c]">{question}</h3>
                  <p className="mt-2 text-sm leading-6 text-[#414844] md:text-base md:leading-7">
                    {answer}
                  </p>
                </div>
              ))}
            </div>
          </section>
        )}

        {copy.blockersTitle && copy.blockersBody && (
          <section className="rounded-[2rem] bg-[#fff4df] px-6 py-8 shadow-sm ring-1 ring-black/5 md:px-8">
            <h2 className="text-2xl font-bold tracking-[-0.04em] text-[#573611] md:text-3xl">
              {copy.blockersTitle}
            </h2>
            <p className="mt-4 max-w-4xl text-base leading-7 text-[#7a5228]">
              {copy.blockersBody}
            </p>
          </section>
        )}

        <section className="rounded-[2rem] bg-[#dcebdd] px-6 py-8 shadow-sm ring-1 ring-black/5 md:px-8">
          <h2 className="text-2xl font-bold tracking-[-0.04em] text-[#002d1c] md:text-3xl">
            {copy.toolTitle}
          </h2>
          <p className="mt-4 max-w-3xl text-base leading-7 text-[#335748]">
            {copy.toolDesc}
          </p>
          <Link
            href={`/${locale}/declutter-checklist/kitchen`}
            className="mt-6 inline-flex items-center rounded-full bg-[#002d1c] px-6 py-3 text-sm font-bold text-white"
          >
            {copy.toolPage}
          </Link>
        </section>

        {copy.relatedTitle && copy.relatedLinks && copy.relatedLinks.length > 0 && (
          <section className="rounded-[2rem] bg-[#dcebdd] px-6 py-8 shadow-sm ring-1 ring-black/5 md:px-8">
            <h2 className="text-2xl font-bold tracking-[-0.04em] text-[#002d1c] md:text-3xl">
              {copy.relatedTitle}
            </h2>
            {copy.relatedIntro && (
              <p className="mt-3 text-base leading-7 text-[#335748]">{copy.relatedIntro}</p>
            )}
            <ul className="mt-5 grid gap-3 text-sm font-semibold md:grid-cols-2 md:text-base">
              {copy.relatedLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={`/${locale}${link.href}`}
                    className="block rounded-2xl bg-white/80 px-4 py-3 text-[#002d1c] hover:bg-white"
                  >
                    → {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        )}
      </div>
    </main>
  );
}
