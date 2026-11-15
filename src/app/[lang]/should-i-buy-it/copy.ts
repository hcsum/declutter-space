import { es } from "./copy-es";
import { de } from "./copy-de";

export type ChoiceOption = {
  value: string;
  label: string;
  points: number;
};

export type BuyCopy = {
  metaTitle: string;
  metaDescription: string;
  keywords: string[];
  homeLabel: string;
  breadcrumbLabel: string;
  eyebrow: string;
  heroTitle: string;
  heroSubtitle: string;
  tool: {
    formTitle: string;
    itemLabel: string;
    itemPlaceholder: string;
    priceLabel: string;
    priceHelp: string;
    currencyLabel: string;
    currencyPlaceholder: string;
    currencyHelp: string;
    shareLabel: string;
    shareCopied: string;
    shareManual: string;
    shareLinkLabel: string;
    shareHelp: string;
    usesLabel: string;
    usesHelp: string;
    usesPresets: { label: string; value: number }[];
    wageTitle: string;
    wageIntro: string;
    payLabel: string;
    payHelp: string;
    payPeriodLabel: string;
    payPeriods: { value: "weekly" | "monthly" | "yearly"; label: string }[];
    payPeriodHelp: string;
    weeklyPayNote: string;
    wageErrors: Record<
      | "invalidNumber"
      | "positivePay"
      | "positiveHours"
      | "totalHours"
      | "netPay"
      | "range",
      string
    >;
    hoursLabel: string;
    hoursHelp: string;
    extraHoursLabel: string;
    extraHoursHelp: string;
    workCostsLabel: string;
    workCostsHelp: string;
    nominalWageLabel: string;
    realWageLabel: string;
    perHourSuffix: string;
    wageDropNote: string;
    questionsTitle: string;
    duplicateLabel: string;
    duplicateOptions: ChoiceOption[];
    moneyLabel: string;
    moneyOptions: ChoiceOption[];
    waitedLabel: string;
    waitedOptions: ChoiceOption[];
    storageLabel: string;
    storageOptions: ChoiceOption[];
    resultTitle: string;
    calculateLabel: string;
    recalculate: string;
    calculating: string;
    wageIncomplete: string;
    startOwnCalculation: string;
    invalidShare: string;
    unnamedItem: string;
    scoreOutOf: string;
    costPerUseLabel: string;
    costPerUseSuffix: string;
    lifeHoursLabel: string;
    lifeHoursSuffix: string;
    notCalculated: string;
    lifeWeeksNote: string;
    breakdownTitle: string;
    breakdownCostPerUse: string;
    breakdownLifeHours: string;
    breakdownDuplicate: string;
    breakdownMoney: string;
    breakdownWaited: string;
    breakdownStorage: string;
    pointsSuffix: string;
    debtCapNote: string;
    incompleteTitle: string;
    incompleteBody: string;
    resetLabel: string;
    savedNote: string;
    verdicts: { min: number; title: string; body: string }[];
  };
  flowchartTitle: string;
  flowchartIntro: string;
  flowchartSteps: { question: string; no: string; yes: string }[];
  flowchartOutro: string;
  wageSectionTitle: string;
  wageSectionBody: string[];
  wageExampleTitle: string;
  wageExampleRows: { label: string; value: string }[];
  wageExampleNote: string;
  scoreSectionTitle: string;
  scoreSectionIntro: string;
  scoreRows: { name: string; points: string; body: string }[];
  faqTitle: string;
  faqs: { question: string; answer: string }[];
  relatedTitle: string;
  relatedIntro: string;
  relatedLinks: { href: string; label: string }[];
};

const en: BuyCopy = {
  metaTitle:
    "Should I Buy It? Free Purchase Decision Scorer | DeclutterYourHome",
  metaDescription:
    "Should I buy it? Answer six questions and get a 0-100 score, the cost per use, and how many hours of your life the price really costs. Free, no signup.",
  keywords: [
    "should i buy it",
    "should i buy",
    "should i buy this",
    "should i buy it flowchart",
    "which one should i get",
    "cost per use calculator",
    "purchase decision tool",
  ],
  homeLabel: "Home",
  breadcrumbLabel: "Should I buy it?",
  eyebrow: "Buy-it-or-not scorer",
  heroTitle: "Should I buy it?",
  heroSubtitle:
    "Six questions, one score. This free tool turns a price tag into two numbers you can actually feel: **what each use costs**, and **how many hours of your life the price is worth**. Nothing to install, no signup needed.",
  tool: {
    formTitle: "Score this purchase",
    itemLabel: "What are you thinking about buying?",
    itemPlaceholder: "Air fryer, winter coat, second monitor...",
    priceLabel: "Price",
    priceHelp: "Use whatever currency you spend in — the math works the same.",
    currencyLabel: "Currency (optional)",
    currencyPlaceholder: "USD, EUR, $, ¥…",
    currencyHelp:
      "Defaults to your page language; you can change it. Product presets use the latest available exchange rate. Use the same currency for price, pay, and work costs; changing the currency does not convert your inputs.",
    shareLabel: "Share this calculation",
    shareCopied: "Link copied",
    shareManual: "Copy the link below to share your calculation.",
    shareLinkLabel: "Your share link",
    shareHelp:
      "Only your result is shared. Your salary, work costs, work schedule, and answers are not included.",
    usesLabel: "How many times / days will you realistically use it?",
    usesHelp:
      "Be honest, not hopeful. Count the uses you can picture in the next two years, not the ones you can imagine over a lifetime.",
    usesPresets: [
      { label: "Daily for a year (365)", value: 365 },
      { label: "Weekly for 2 years (104)", value: 104 },
      { label: "Monthly for 3 years (36)", value: 36 },
      { label: "A handful of times (5)", value: 5 },
    ],
    wageTitle: "Your real hourly wage",
    wageIntro:
      "A price is easier to judge in hours than in money. But your real wage is not what your contract says — it is what is left after the time and money that only exist because you have a job.",
    payLabel: "Take-home pay (after tax)",
    payHelp:
      "What actually lands in your account for the selected period. For variable income, use a representative average.",
    payPeriodLabel: "Pay period",
    payPeriods: [
      { value: "weekly", label: "Weekly" },
      { value: "monthly", label: "Monthly" },
      { value: "yearly", label: "Yearly" },
    ],
    payPeriodHelp:
      "Changing the period keeps your entered amount and recalculates. Hours and work costs below are always weekly. Monthly pay × 12 ÷ 52; yearly pay ÷ 52.",
    weeklyPayNote: "Average weekly take-home pay: {amount}",
    wageErrors: {
      invalidNumber: "Enter a valid number of zero or more.",
      positivePay:
        "Enter take-home pay greater than zero to calculate your wage.",
      positiveHours:
        "Enter paid hours greater than zero to calculate your wage.",
      totalHours:
        "Paid and unpaid work hours together cannot exceed 168 per week.",
      netPay:
        "Weekly work costs must be less than your average weekly take-home pay to calculate a positive real wage.",
      range:
        "This amount is too large or too small to calculate reliably. Check your entry.",
    },
    hoursLabel: "Paid hours per week",
    hoursHelp: "The hours you are paid for. Usually 35-40.",
    extraHoursLabel: "Unpaid work hours per week",
    extraHoursHelp:
      "Commute, getting ready, the extra half hour nobody logs, work calls at home. This time is spent on the job even though nobody pays for it.",
    workCostsLabel: "Work-only spending per week",
    workCostsHelp:
      "Gas, parking, transit passes, lunches out, coffee runs, work clothes, childcare you would not need otherwise.",
    nominalWageLabel: "Wage on paper",
    realWageLabel: "Your real wage",
    perHourSuffix: "per hour",
    wageDropNote: "That is {percent}% lower than the number on your payslip.",
    questionsTitle: "Four questions the calculator cannot answer for you",
    duplicateLabel: "Do you already own something that does this job?",
    duplicateOptions: [
      { value: "no", label: "No, nothing close", points: 15 },
      {
        value: "sort-of",
        label: "Something similar, but it is worse",
        points: 7,
      },
      { value: "yes", label: "Yes, and it still works", points: 0 },
    ],
    moneyLabel: "Where is the money coming from?",
    moneyOptions: [
      { value: "spare", label: "Spare cash I will not miss", points: 15 },
      { value: "tight", label: "It fits, but the month gets tight", points: 8 },
      { value: "debt", label: "Credit card or buy-now-pay-later", points: 0 },
    ],
    waitedLabel: "How long have you wanted this?",
    waitedOptions: [
      { value: "months", label: "Months — it keeps coming back", points: 15 },
      { value: "weeks", label: "A few weeks", points: 11 },
      { value: "days", label: "A few days", points: 6 },
      { value: "today", label: "I found out it existed today", points: 0 },
    ],
    storageLabel: "Where will it live in your home?",
    storageOptions: [
      { value: "spot", label: "It has a spot already", points: 10 },
      { value: "make-room", label: "I would have to make room", points: 5 },
      { value: "no-idea", label: "No idea", points: 0 },
    ],
    resultTitle: "So, should you buy it?",
    calculateLabel: "Show my result",
    recalculate: "Recalculate my result",
    calculating: "Calculating your result…",
    wageIncomplete:
      "Check the income and weekly work fields above, or leave pay blank to skip work-time calculation.",
    startOwnCalculation: "Check your own purchase",
    invalidShare: "This result link is incomplete or invalid.",
    unnamedItem: "This purchase",
    scoreOutOf: "out of 100",
    costPerUseLabel: "Cost per use",
    costPerUseSuffix: "per use",
    lifeHoursLabel: "Price in work hours",
    lifeHoursSuffix: "hours",
    notCalculated: "Not calculated",
    lifeWeeksNote: "About {weeks} weeks at your weekly work schedule.",
    breakdownTitle: "Where the points came from",
    breakdownCostPerUse: "Cost per use",
    breakdownLifeHours: "Price in life hours",
    breakdownDuplicate: "Not a duplicate",
    breakdownMoney: "Money source",
    breakdownWaited: "How long you waited",
    breakdownStorage: "It has a home",
    pointsSuffix: "pts",
    debtCapNote:
      "Score capped at 49: paying interest on this turns a one-time price into a recurring one. If you still want it in a month, buy it with money you already have.",
    incompleteTitle: "Fill in the price and the number of uses",
    incompleteBody:
      "The score needs a price and a realistic use count. Everything else sharpens the answer, but those two carry most of it.",
    resetLabel: "Clear and start over",
    savedNote:
      "Your inputs are saved in this browser. Results appear only when you calculate.",
    verdicts: [
      {
        min: 75,
        title: "Buy it",
        body: "Based on the information provided, the overall score supports this purchase. That does not mean every factor scored well. Review the breakdown and consider any questions left unanswered before deciding.",
      },
      {
        min: 55,
        title: "Probably — check a few things first",
        body: "The overall score is promising, but some factors deserve another look. In the breakdown, compare each score with its maximum. If storage scored poorly, decide where it will go. If the waiting period scored poorly, give it another week and see whether you still want it.",
      },
      {
        min: 35,
        title: "Not yet",
        body: "The information provided suggests waiting rather than buying now. Add it to a wish list with today's date and revisit it in 30 days. If you still want it, review the cost, expected use and any lower-scoring factors before deciding.",
      },
      {
        min: 0,
        title: "Don't buy it",
        body: "Based on the information provided, this purchase scores poorly. Consider using something you already own, borrowing, or going without for now. If it meets an essential need, review the assumptions and alternatives before deciding.",
      },
    ],
  },
  flowchartTitle: "The should I buy it flowchart",
  flowchartIntro:
    "If you want the short version, walk these five questions in order. Stop at the first no — that is your answer, and nothing further down the list will rescue it.",
  flowchartSteps: [
    {
      question: "1. Do I already own something that does this job?",
      no: "No — keep going.",
      yes: "Yes → stop. Use what you own for two more weeks first. Upgrades bought while the old one still works are how homes fill up.",
    },
    {
      question: "2. Can I pay for it with money I already have?",
      no: "No → stop. Financing turns one price into several. Wait until it is cash.",
      yes: "Yes — keep going.",
    },
    {
      question: "3. Does the cost per use land under a few dollars?",
      no: "No → stop, unless it is a genuine occasion item. Otherwise you are paying rental prices to own something.",
      yes: "Yes — keep going.",
    },
    {
      question: "4. Is the price worth that many hours of my life?",
      no: "No → stop. Divide the price by your real hourly wage. If the answer is a full work week for something you will use twice, the price tag was never the real cost.",
      yes: "Yes — keep going.",
    },
    {
      question: "5. Do I know exactly where it will live?",
      no: "No → wait. An item with no home becomes clutter on day one.",
      yes: "Yes → buy it, and enjoy it without the second-guessing.",
    },
  ],
  flowchartOutro:
    "The scorer above is the same flowchart with numbers attached, so a strong yes on four questions can carry a soft maybe on the fifth.",
  wageSectionTitle: "Why your real hourly wage is lower than you think",
  wageSectionBody: [
    "Vicki Robin's Your Money or Your Life made the case in 1992 that money is life energy: you traded hours for it, so every price is a number of hours you cannot get back. The catch is that the hours in that trade are more than the hours on your timesheet.",
    "Getting to work costs time. Getting ready costs time. So does the commute back, the checking of messages at night, and the recovery evening you spend doing nothing because the day drained you. Then there is money that only leaves your account because you have a job: transit, parking, lunches out, work clothes, the coffee that makes the morning survivable.",
    "Subtract both and you get your real hourly wage. For most office workers it lands 30-45% below the number on the payslip — which means most prices cost noticeably more hours than they appear to.",
  ],
  wageExampleTitle: "A worked example",
  wageExampleRows: [
    { label: "Take-home pay", value: "$962 per week" },
    { label: "Paid hours", value: "40 per week" },
    { label: "Wage on paper", value: "$24.04 per hour" },
    { label: "Commute + getting ready", value: "9 hours per week" },
    { label: "Work-only spending", value: "$261 per week" },
    { label: "Real wage", value: "$14.30 per hour" },
  ],
  wageExampleNote:
    "Same job, same payslip, 41% less per hour. A $200 purchase is not 8 hours of work — it is 14. Run your own numbers in the tool above and the gap is usually wider than you expected.",
  scoreSectionTitle: "How the score works",
  scoreSectionIntro:
    "One hundred points, six dimensions. Nothing here is a mystery — you can recompute it on paper if you disagree with the weights.",
  scoreRows: [
    {
      name: "Cost per use",
      points: "25 points",
      body: "Price divided by realistic uses. Under $1 per use scores full marks, over $25 per use scores almost nothing. This is the number that separates a coat you wear all winter from a coat you wear at one wedding.",
    },
    {
      name: "Price in life hours",
      points: "20 points",
      body: "Price divided by your real hourly wage. Under an hour is free-feeling; a full work week for one object almost never survives contact with hindsight.",
    },
    {
      name: "Not a duplicate",
      points: "15 points",
      body: "Owning a working version of the same thing is the most common reason a purchase becomes clutter within a month.",
    },
    {
      name: "Money source",
      points: "15 points",
      body: "Cash you will not miss scores full marks. Credit and buy-now-pay-later score zero, and also cap the total at 49.",
    },
    {
      name: "How long you waited",
      points: "15 points",
      body: "A want that survived months is a different animal from one that was born in an ad twenty minutes ago. Time is the cheapest filter there is.",
    },
    {
      name: "It has a home",
      points: "10 points",
      body: "Every object needs somewhere to be. An item with no assigned spot starts life as clutter, no matter how good the deal was.",
    },
  ],
  faqTitle: "Should I buy it: FAQ",
  faqs: [
    {
      question: "How does the should I buy it score work?",
      answer:
        "It splits 100 points across six things: cost per use (25), the price measured in hours of your real wage (20), whether you already own something similar (15), where the money is coming from (15), how long you have wanted it (15), and whether you know where it will live (10). Above 75 is a buy, 55-74 means fix your weakest answer first, 35-54 means wait, and below 35 means the honest answer is no.",
    },
    {
      question: "What is a good cost per use?",
      answer:
        "For things you use in ordinary life, under $1 per use is excellent and anything over $10 per use deserves a second look. Occasion items follow a different scale — a suit worn five times at $40 per wear is normal and fine. The mistake is measuring an occasion item with an everyday ruler.",
    },
    {
      question: "Is cost per use the same as cost per wear?",
      answer:
        "Same formula, different word. Cost per wear is the clothing version. If you are pricing a garment, use the cost per wear calculator, which also separates everyday pieces from occasion pieces and runs the 30-wear test.",
    },
    {
      question: "It is on sale. Does that change the answer?",
      answer:
        "Only through the price field. A discount lowers cost per use and lowers the hours it costs you, and the score moves accordingly. What a discount never changes is whether you already own one, whether you have somewhere to put it, or whether you wanted it before you saw the tag. Those three carry 40 of the 100 points for exactly that reason.",
    },
    {
      question: "How long should I wait before buying something?",
      answer:
        "Thirty days for anything above a trivial amount is the rule most people converge on, and this tool agrees: wanting something for months earns full points, wanting it since this morning earns none. Put it on a list, date it, and revisit. The items that survive a month are worth buying; the rest quietly answer the question for you.",
    },
    {
      question: "Do you store my answers?",
      answer:
        "Your inputs are saved in your browser through local storage. Click Show my result to calculate; editing inputs does not change an existing result. Sharing creates a result-only link with the product, currency, score, cost per use, and work time needed. It does not include your salary, expenses, work schedule, or answers. Clearing browser data removes your local save, but not results you have already shared.",
    },
  ],
  relatedTitle: "Keep going",
  relatedIntro:
    "Deciding not to buy is the cheap half. Here is what handles the things already in the house:",
  relatedLinks: [
    { href: "/cost-per-wear-calculator", label: "Cost per wear calculator" },
    {
      href: "/things-to-stop-buying",
      label: "10 things to stop buying for a clutter-free home",
    },
    {
      href: "/decluttering-decision-guide",
      label: "Decision guide for items you are unsure about",
    },
    { href: "/declutter-checklist", label: "Interactive declutter checklist" },
  ],
};

const zh: BuyCopy = {
  metaTitle: "该不该买？免费购买决策打分器 | DeclutterYourHome",
  metaDescription:
    "该不该买这件东西？回答六个问题，得到 0-100 分的判断，同时看到每次使用成本，以及这个价格换算成多少小时的人生。免费，无需注册。",
  keywords: [
    "该不该买",
    "要不要买",
    "购买决策工具",
    "每次使用成本",
    "冲动消费",
    "should i buy it",
  ],
  homeLabel: "首页",
  breadcrumbLabel: "该不该买？",
  eyebrow: "买或不买打分器",
  heroTitle: "这东西，该不该买？",
  heroSubtitle:
    "六个问题，一个分数。这个免费工具把价签换算成两个你真能感觉到的数字：**每用一次花多少钱**，以及**这笔钱值你多少小时的人生**。不用安装，也无需注册。",
  tool: {
    formTitle: "给这笔消费打分",
    itemLabel: "你在考虑买什么？",
    itemPlaceholder: "空气炸锅、冬季外套、第二块显示器……",
    priceLabel: "价格",
    priceHelp: "用你平时花的货币填就行，算法是一样的。",
    currencyLabel: "币种（选填）",
    currencyPlaceholder: "CNY、USD、¥、$…",
    currencyHelp:
      "根据页面语言默认选择，可自行修改。预设商品按最新可用汇率换算；价格、收入与工作开销请使用同一币种。修改币种不会换算已填金额。",
    shareLabel: "分享本次计算",
    shareCopied: "链接已复制",
    shareManual: "复制下方链接即可分享本次计算。",
    shareLinkLabel: "分享链接",
    shareHelp: "只分享计算结果，不包含工资、工作开销、工作时间或问卷答案。",
    usesLabel: "你实际会用它多少次，或多少天？",
    usesHelp:
      "按实际会发生的次数填，不要按理想状态填。只算未来两年里你能具体想象出来的使用场景。",
    usesPresets: [
      { label: "每天用，用一年（365）", value: 365 },
      { label: "每周用，用两年（104）", value: 104 },
      { label: "每月用，用三年（36）", value: 36 },
      { label: "偶尔用几次（5）", value: 5 },
    ],
    wageTitle: "你的真实时薪",
    wageIntro:
      "价格换成小时比换成钱更容易判断。但真实时薪不是合同上写的那个数，而是扣掉「只因为你要上班才存在」的时间和开销之后，真正剩下的部分。",
    payLabel: "到手收入（税后）",
    payHelp:
      "填写所选周期内实际到账的金额。收入不固定时，可使用有代表性的平均值。",
    payPeriodLabel: "收入周期",
    payPeriods: [
      { value: "weekly", label: "周薪" },
      { value: "monthly", label: "月薪" },
      { value: "yearly", label: "年薪" },
    ],
    payPeriodHelp:
      "切换周期会保留输入金额并重新计算。下方工时与工作开销始终按每周填写。月薪 × 12 ÷ 52；年薪 ÷ 52。",
    weeklyPayNote: "平均每周到手收入：{amount}",
    wageErrors: {
      invalidNumber: "请输入大于或等于零的有效数字。",
      positivePay: "到手收入需大于零才能计算时薪。",
      positiveHours: "带薪工时需大于零才能计算时薪。",
      totalHours: "每周带薪和无薪工作时间合计不能超过 168 小时。",
      netPay: "每周工作开销需低于平均每周到手收入，才能计算正的真实时薪。",
      range: "金额过大或过小，无法可靠计算，请检查输入。",
    },
    hoursLabel: "每周计薪工时",
    hoursHelp: "公司按这个时长付你钱，通常是 35–40 小时。",
    extraHoursLabel: "每周不计薪但为工作花掉的时间",
    extraHoursHelp:
      "通勤、出门前的准备、每天多待的那半小时、下班后回的工作消息。这些时间同样花在了工作上，只是没人付钱。",
    workCostsLabel: "每周只因上班才会有的开销",
    workCostsHelp:
      "油钱、停车费、通勤卡、在外吃的午饭、咖啡、通勤穿的衣服、以及不上班就不需要的托管费用。",
    nominalWageLabel: "名义时薪",
    realWageLabel: "真实时薪",
    perHourSuffix: "每小时",
    wageDropNote: "比工资条上的数字低了 {percent}%。",
    questionsTitle: "四个计算器替你答不了的问题",
    duplicateLabel: "家里已经有能干这件事的东西了吗？",
    duplicateOptions: [
      { value: "no", label: "没有，也没有接近的", points: 15 },
      { value: "sort-of", label: "有类似的，但那个不太好用", points: 7 },
      { value: "yes", label: "有，而且还能正常用", points: 0 },
    ],
    moneyLabel: "这笔钱从哪来？",
    moneyOptions: [
      { value: "spare", label: "闲钱，花了也不影响", points: 15 },
      { value: "tight", label: "买得起，但这个月会紧一点", points: 8 },
      { value: "debt", label: "信用卡或者分期", points: 0 },
    ],
    waitedLabel: "你想要它多久了？",
    waitedOptions: [
      { value: "months", label: "好几个月了，一直反复想起", points: 15 },
      { value: "weeks", label: "几周", points: 11 },
      { value: "days", label: "几天", points: 6 },
      { value: "today", label: "今天才知道有这东西", points: 0 },
    ],
    storageLabel: "它买回来放在家里哪儿？",
    storageOptions: [
      { value: "spot", label: "位置已经有了", points: 10 },
      { value: "make-room", label: "得先腾个地方", points: 5 },
      { value: "no-idea", label: "还没想过", points: 0 },
    ],
    resultTitle: "这件东西，值得买吗？",
    calculateLabel: "查看我的结果",
    recalculate: "重新计算结果",
    calculating: "正在计算结果…",
    wageIncomplete:
      "请检查上方收入和每周工作信息，或清空收入以跳过工作时间计算。",
    startOwnCalculation: "测测我想买的东西",
    invalidShare: "此结果链接不完整或无效。",
    unnamedItem: "这笔消费",
    scoreOutOf: "满分 100 分",
    costPerUseLabel: "每次使用成本",
    costPerUseSuffix: "每次",
    lifeHoursLabel: "价格折合工作时间",
    lifeHoursSuffix: "小时",
    notCalculated: "未计算",
    lifeWeeksNote: "按你每周投入的工作时间，约需 {weeks} 周。",
    breakdownTitle: "分数是怎么来的",
    breakdownCostPerUse: "每次使用成本",
    breakdownLifeHours: "价格折合工时",
    breakdownDuplicate: "不是重复购买",
    breakdownMoney: "资金来源",
    breakdownWaited: "想了多久",
    breakdownStorage: "有固定位置",
    pointsSuffix: "分",
    debtCapNote:
      "分数被压到 49：一旦要付利息，一次性的价格就变成了长期支出。如果一个月后你还想要，用手头已有的钱再买。",
    incompleteTitle: "先填价格和使用次数",
    incompleteBody:
      "打分至少需要价格和一个现实的使用次数。其余问题让结论更准，但这两个决定了大部分分数。",
    resetLabel: "清空重来",
    savedNote: "输入会保存在当前浏览器中，点击计算后才会显示结果。",
    verdicts: [
      {
        min: 75,
        title: "可以买",
        body: "根据已填写的信息，综合得分支持这笔购买，但不代表每一项都得分高。决定前，可以再看看评分明细，并补充考虑尚未回答的问题。",
      },
      {
        min: 55,
        title: "可以考虑，先确认一下",
        body: "综合得分不错，但有些方面值得再想想。查看明细时，要把每项得分和该项满分一起比较。如果收纳得分偏低，先定好放哪儿；如果等待时间得分偏低，再等一周，看看自己是否还想买。",
      },
      {
        min: 35,
        title: "先别买",
        body: "根据已填写的信息，这笔购买更适合先缓一缓。把它记进心愿清单，标上今天的日期，30 天后再看看。如果仍然想买，再核对价格、预计使用次数和得分偏低的项目。",
      },
      {
        min: 0,
        title: "别买",
        body: "根据已填写的信息，这笔购买的得分偏低。可以考虑用现有的东西替代、借用，或暂时不买。如果确实是必需品，再核对输入是否符合实际，并比较其他选择。",
      },
    ],
  },
  flowchartTitle: "「该不该买」决策流程图（should i buy it flowchart）",
  flowchartIntro:
    "想要简版就按顺序走这五个问题。走到第一个「否」就停下——那就是答案，后面的问题救不回来。",
  flowchartSteps: [
    {
      question: "1. 家里已经有能干这件事的东西了吗？",
      no: "没有 → 继续。",
      yes: "有 → 停。先用手上那个再撑两周。旧的还能用就先买新的，正是家里越堆越满的主要原因。",
    },
    {
      question: "2. 能用手头已有的钱付吗？",
      no: "不能 → 停。分期会把一个价格变成好几笔。等到能一次付清再说。",
      yes: "能 → 继续。",
    },
    {
      question: "3. 每次使用成本能压到几块钱以内吗？",
      no: "不能 → 停，除非它确实是场合用品。否则你是在用租金的价格买下所有权。",
      yes: "能 → 继续。",
    },
    {
      question: "4. 这个价格值得用这么多小时的人生去换吗？",
      no: "不值 → 停。用价格除以真实时薪。如果一件只用两次的东西要花掉整整一个工作周，那价签从来就不是真正的成本。",
      yes: "值 → 继续。",
    },
    {
      question: "5. 你确切知道它放在哪儿吗？",
      no: "不知道 → 等。没有固定位置的东西，从进门第一天起就是杂物。",
      yes: "知道 → 买，然后别再回头纠结。",
    },
  ],
  flowchartOutro:
    "上面的打分器就是这张流程图加上了权重，所以四项明确通过时，可以带上第五项的犹豫一起过关。",
  wageSectionTitle: "为什么你的真实时薪比想象中低",
  wageSectionBody: [
    "Vicki Robin 在 1992 年的《Your Money or Your Life》里提出：钱就是生命能量（money is life energy）。你用小时换来了它，所以每个价格都等于一段拿不回来的时间。问题在于，这笔交易里的小时数，比考勤表上的多。",
    "去上班要花时间，出门前的准备要花时间，回程、晚上翻工作消息、以及被一天掏空之后什么都不想干的那个晚上，同样都要花时间。此外还有一类钱：只因为你有工作才会离开账户——通勤、停车、外食午餐、通勤穿的衣服、让早晨能撑下去的那杯咖啡。",
    "把这两类都扣掉，才是真实时薪。对多数上班族来说，它比工资条低 30–45%——也就是说，大多数商品消耗的小时数，都明显多于它看上去的样子。",
  ],
  wageExampleTitle: "一个算给你看的例子",
  wageExampleRows: [
    { label: "每周到手", value: "$962" },
    { label: "计薪工时", value: "每周 40 小时" },
    { label: "名义时薪", value: "$24.04 / 小时" },
    { label: "通勤 + 准备时间", value: "每周 9 小时" },
    { label: "只因上班产生的开销", value: "每周 $261" },
    { label: "真实时薪", value: "$14.30 / 小时" },
  ],
  wageExampleNote:
    "同一份工作、同一张工资条，每小时少了 41%。一件 200 美元的东西不是 8 小时工作，而是 14 小时。用上面的工具填自己的数字，差距通常比你预期的还大。",
  scoreSectionTitle: "分数是怎么算的",
  scoreSectionIntro:
    "总分 100，六个维度。这里没有黑箱，你不同意权重的话，可以自己在纸上重算一遍。",
  scoreRows: [
    {
      name: "每次使用成本",
      points: "25 分",
      body: "价格除以现实使用次数。低于 $1/次拿满分，高于 $25/次几乎拿不到分。整个冬天都在穿的外套和只在一场婚礼上穿的外套，区别就在这一项。",
    },
    {
      name: "价格折合人生小时",
      points: "20 分",
      body: "价格除以真实时薪。不到一小时基本没感觉；为一件东西花掉整整一个工作周，事后几乎都会后悔。",
    },
    {
      name: "不是重复购买",
      points: "15 分",
      body: "家里已经有一个还能用的同类物品，是新买的东西一个月内变成杂物的最常见原因。",
    },
    {
      name: "资金来源",
      points: "15 分",
      body: "不影响生活的闲钱拿满分。信用卡和分期拿零分，并且会把总分压到 49 以内。",
    },
    {
      name: "想了多久",
      points: "15 分",
      body: "持续几个月的想要，和二十分钟前被一条广告激起的想要，完全是两回事。时间是最便宜的过滤器。",
    },
    {
      name: "有固定位置",
      points: "10 分",
      body: "每件东西都得有地方待。没有指定位置的物品，从第一天就是杂物，折扣再大也一样。",
    },
  ],
  faqTitle: "该不该买：常见问题",
  faqs: [
    {
      question: "这个分数是怎么算出来的？",
      answer:
        "100 分拆成六项：每次使用成本 25 分、价格折合真实时薪的工时 20 分、是否已有同类物品 15 分、这笔钱的来源 15 分、你想要它多久 15 分、是否知道它放哪 10 分。75 分以上可以买，55–74 分先补上最弱的一项，35–54 分建议等一等，35 分以下诚实的答案就是不买。",
    },
    {
      question: "每次使用成本多少算好？",
      answer:
        "日常使用的东西，低于 $1/次很优秀，超过 $10/次就值得再想想。场合用品是另一把尺子——一套西装穿五次、$40/次，完全正常。常见的错误是拿日常品的标准去量场合品。",
    },
    {
      question: "cost per use 和 cost per wear 是一回事吗？",
      answer:
        "公式一样，只是说法不同，cost per wear 是衣服版本。如果你算的是衣服，用 cost per wear 计算器更合适——那里还区分了日常款和场合款，并带 30-wear test。",
    },
    {
      question: "正在打折，会改变结论吗？",
      answer:
        "只通过价格这一项起作用。折扣会拉低每次使用成本、也拉低它花掉的工时，分数会跟着变。但折扣永远改变不了三件事：你是不是已经有一个、有没有地方放、以及你在看到价签之前是否想要它。这三项一共占 40 分，原因正在于此。",
    },
    {
      question: "买之前该等多久？",
      answer:
        "只要不是小钱，多数人最后收敛到的答案是 30 天，这个工具也是同一个立场：想了几个月拿满分，今天早上才想要拿零分。把它记到清单上、写上日期、过阵子再看。撑过一个月的东西值得买，剩下的会自己替你回答。",
    },
    {
      question: "我的答案会被保存吗？",
      answer:
        "输入会通过 local storage 保存在当前浏览器中。点击查看结果后才会计算，修改输入不会改变已有结果。分享链接只包含商品、币种、分数、单次成本和购买所需工作时间，不包含工资、开销、工作时间安排或问卷答案。清除浏览器数据会删除本地保存，但不会删除已经分享的结果。",
    },
  ],
  relatedTitle: "接着看",
  relatedIntro: "不买只是省事的那一半。已经在家里的东西，用下面这些处理：",
  relatedLinks: [
    { href: "/cost-per-wear-calculator", label: "Cost per wear 计算器" },
    { href: "/things-to-stop-buying", label: "10 件该停止买的东西" },
    { href: "/decluttering-decision-guide", label: "犹豫物品决策指南" },
    { href: "/declutter-checklist", label: "互动断舍离清单" },
  ],
};

const ja: BuyCopy = {
  metaTitle: "これ、買うべき？ 無料の購入判断スコア | DeclutterYourHome",
  metaDescription:
    "買うべきか迷ったら。6つの質問に答えると 0-100 のスコア、1回あたりのコスト、そしてその値段が人生の何時間分かが出ます。無料・登録不要。",
  keywords: [
    "買うべきか",
    "買い物 判断",
    "衝動買い 防止",
    "1回あたりのコスト",
    "should i buy it",
  ],
  homeLabel: "ホーム",
  breadcrumbLabel: "これ、買うべき？",
  eyebrow: "買う / 買わない スコア",
  heroTitle: "これ、買うべき？",
  heroSubtitle:
    "6つの質問で1つのスコア。値札を、実感できる2つの数字に変えます。**1回使うたびにいくらかかるのか**、そして**その値段は人生の何時間分か**。インストールも登録も不要です。",
  tool: {
    formTitle: "この買い物を採点する",
    itemLabel: "何を買おうとしていますか？",
    itemPlaceholder: "エアフライヤー、冬のコート、2枚目のモニター…",
    priceLabel: "価格",
    priceHelp: "普段使っている通貨のままで大丈夫です。計算は同じです。",
    currencyLabel: "通貨（任意）",
    currencyPlaceholder: "JPY、USD、¥、$…",
    currencyHelp:
      "ページの言語に合わせて設定され、変更もできます。商品例は最新の利用可能な為替レートで換算します。価格・収入・仕事の支出は同じ通貨で入力してください。通貨を変更しても入力済みの金額は換算されません。",
    shareLabel: "この計算を共有",
    shareCopied: "リンクをコピーしました",
    shareManual: "下のリンクをコピーして計算を共有できます。",
    shareLinkLabel: "共有リンク",
    shareHelp:
      "共有するのは結果だけです。収入、仕事の支出、労働時間、各回答は含まれません。",
    usesLabel: "実際に何回、または何日使う見込みですか？",
    usesHelp:
      "理想ではなく実際の回数で。これから2年のあいだに具体的に想像できる使用回数だけを数えてください。",
    usesPresets: [
      { label: "毎日1年（365）", value: 365 },
      { label: "毎週2年（104）", value: 104 },
      { label: "毎月3年（36）", value: 36 },
      { label: "数回だけ（5）", value: 5 },
    ],
    wageTitle: "あなたの本当の時給",
    wageIntro:
      "値段は金額より時間で見るほうが判断しやすくなります。ただし本当の時給は契約書の数字ではなく、仕事があるからこそ発生する時間とお金を引いたあとに残る額です。",
    payLabel: "手取り収入（税引き後）",
    payHelp:
      "選んだ期間に実際に受け取る金額を入力します。収入が変動する場合は、実態に合った平均額を使えます。",
    payPeriodLabel: "収入の期間",
    payPeriods: [
      { value: "weekly", label: "週給" },
      { value: "monthly", label: "月給" },
      { value: "yearly", label: "年収" },
    ],
    payPeriodHelp:
      "期間を変えても入力額は変わらず、計算結果が更新されます。下の時間と仕事の支出は常に週単位です。月給 × 12 ÷ 52、年収 ÷ 52で換算します。",
    weeklyPayNote: "週あたりの平均手取り：{amount}",
    wageErrors: {
      invalidNumber: "0以上の有効な数値を入力してください。",
      positivePay:
        "時給を計算するには、0より大きい手取り額を入力してください。",
      positiveHours:
        "時給を計算するには、0より大きい有給労働時間を入力してください。",
      totalHours: "有給と無給の労働時間の合計は、週168時間を超えられません。",
      netPay:
        "正の実質時給を計算するには、週の仕事の支出を週あたりの平均手取りより少なくしてください。",
      range:
        "金額が大きすぎるか小さすぎるため計算できません。入力を確認してください。",
    },
    hoursLabel: "週あたりの有給労働時間",
    hoursHelp: "給料が支払われる時間。通常は35〜40時間です。",
    extraHoursLabel: "週あたりの無給の仕事時間",
    extraHoursHelp:
      "通勤、身支度、誰も記録しない残りの30分、帰宅後の仕事の連絡。給料は出ませんが、仕事に使われている時間です。",
    workCostsLabel: "週あたりの仕事専用の出費",
    workCostsHelp:
      "ガソリン、駐車場、定期代、外食のランチ、コーヒー、通勤用の服、仕事がなければ不要な預かり費用など。",
    nominalWageLabel: "額面の時給",
    realWageLabel: "本当の時給",
    perHourSuffix: "／時",
    wageDropNote: "給与明細の数字より {percent}% 低い金額です。",
    questionsTitle: "計算では答えが出ない4つの質問",
    duplicateLabel: "同じ役割の物をすでに持っていますか？",
    duplicateOptions: [
      { value: "no", label: "いいえ、近い物もない", points: 15 },
      { value: "sort-of", label: "似た物はあるが使い勝手が悪い", points: 7 },
      { value: "yes", label: "はい、まだ問題なく使える", points: 0 },
    ],
    moneyLabel: "お金はどこから出しますか？",
    moneyOptions: [
      { value: "spare", label: "余裕資金で、生活に影響しない", points: 15 },
      { value: "tight", label: "買えるが今月は少し苦しくなる", points: 8 },
      { value: "debt", label: "クレジットや後払い・分割", points: 0 },
    ],
    waitedLabel: "どのくらい前から欲しいですか？",
    waitedOptions: [
      { value: "months", label: "数か月、何度も思い出している", points: 15 },
      { value: "weeks", label: "数週間", points: 11 },
      { value: "days", label: "数日", points: 6 },
      { value: "today", label: "存在を知ったのは今日", points: 0 },
    ],
    storageLabel: "家のどこに置きますか？",
    storageOptions: [
      { value: "spot", label: "置き場所はもう決まっている", points: 10 },
      { value: "make-room", label: "場所を空ける必要がある", points: 5 },
      { value: "no-idea", label: "考えていない", points: 0 },
    ],
    resultTitle: "この買い物、どうする？",
    calculateLabel: "結果を見る",
    recalculate: "結果を再計算",
    calculating: "結果を計算しています…",
    wageIncomplete:
      "収入と週の労働情報を確認するか、収入を空欄にして労働時間の計算を省略してください。",
    startOwnCalculation: "自分の買い物もチェックする",
    invalidShare: "この結果リンクは不完全か、無効です。",
    unnamedItem: "この買い物",
    scoreOutOf: "100点満点",
    costPerUseLabel: "1回あたりのコスト",
    costPerUseSuffix: "／回",
    lifeHoursLabel: "価格を労働時間に換算",
    lifeHoursSuffix: "時間",
    notCalculated: "未計算",
    lifeWeeksNote: "入力した週の労働時間では、約 {weeks} 週間分です。",
    breakdownTitle: "点数の内訳",
    breakdownCostPerUse: "1回あたりのコスト",
    breakdownLifeHours: "労働時間に換算した値段",
    breakdownDuplicate: "重複していない",
    breakdownMoney: "お金の出どころ",
    breakdownWaited: "待った期間",
    breakdownStorage: "置き場所がある",
    pointsSuffix: "点",
    debtCapNote:
      "スコアは49点で頭打ちです。利息を払うと、一度きりの値段が継続的な支出に変わります。1か月後もまだ欲しければ、手持ちのお金で買いましょう。",
    incompleteTitle: "価格と使用回数を入力してください",
    incompleteBody:
      "採点には価格と現実的な使用回数が必要です。他の質問は精度を上げますが、この2つが大半を決めます。",
    resetLabel: "入力をクリアする",
    savedNote:
      "入力はこのブラウザーに保存されます。計算ボタンを押すと結果が表示されます。",
    verdicts: [
      {
        min: 75,
        title: "買ってよさそう",
        body: "入力された情報では、総合スコアは購入を後押しする結果です。ただし、すべての項目が高得点とは限りません。決める前に点数の内訳を確認し、未回答の項目についても考えてみましょう。",
      },
      {
        min: 55,
        title: "気になる点を確認してから",
        body: "総合スコアはまずまずですが、見直したい点があります。内訳では各項目の点数を、その項目の満点と比べてください。置き場所の得点が低ければ、先にしまう場所を決めましょう。待った期間の得点が低ければ、もう1週間たっても欲しいか確かめてみてください。",
      },
      {
        min: 35,
        title: "今は待ったほうがよさそう",
        body: "入力された情報では、今すぐ買うよりも少し待つほうがよさそうです。欲しいものリストに今日の日付と一緒に書き、30日後に見直しましょう。まだ欲しければ、価格や使う回数、得点の低かった項目をもう一度確認してみてください。",
      },
      {
        min: 0,
        title: "今回は見送りがおすすめ",
        body: "入力された情報では、この買い物のスコアは低めです。手持ちの物で代用する、借りる、今は買わずに過ごすといった方法を考えてみましょう。生活に欠かせない物なら、入力内容が実情に合っているか確認し、ほかの選択肢とも比べてください。",
      },
    ],
  },
  flowchartTitle: "「買うべきか」フローチャート",
  flowchartIntro:
    "短く済ませたいなら、この5問を順番に。最初の「いいえ」で止めてください。それが答えで、その先の質問では取り返せません。",
  flowchartSteps: [
    {
      question: "1. 同じ役割の物をすでに持っている？",
      no: "いいえ → 次へ。",
      yes: "はい → 終了。まず今ある物をあと2週間使ってください。古い物がまだ使えるうちに買う買い替えが、家が埋まる主な原因です。",
    },
    {
      question: "2. 今あるお金で払える？",
      no: "いいえ → 終了。分割は1つの値段を複数の支払いに変えます。現金で買えるようになるまで待ちましょう。",
      yes: "はい → 次へ。",
    },
    {
      question: "3. 1回あたりのコストは数百円台に収まる？",
      no: "いいえ → 本当の「特別な日」用でなければ終了。そうでなければ、レンタル並みの単価を払って所有していることになります。",
      yes: "はい → 次へ。",
    },
    {
      question: "4. その値段は人生の時間と釣り合う？",
      no: "いいえ → 終了。価格を本当の時給で割ってください。2回しか使わない物に丸1週間分の労働が必要なら、値札は本当のコストではありません。",
      yes: "はい → 次へ。",
    },
    {
      question: "5. 置き場所を正確に言える？",
      no: "いいえ → 待つ。置き場所のない物は初日から散らかりの一部になります。",
      yes: "はい → 買って、あとは迷わず使いましょう。",
    },
  ],
  flowchartOutro:
    "上のスコアは、このフローチャートに重みを付けたものです。4問がはっきり通れば、5問目の迷いは一緒に通過できます。",
  wageSectionTitle: "本当の時給が思ったより低い理由",
  wageSectionBody: [
    "Vicki Robin は 1992 年の『Your Money or Your Life』で、お金は life energy（生命エネルギー）だと書きました。時間と引き換えに得たものだから、あらゆる値段は取り戻せない時間の量でもあります。問題は、その交換に使われた時間が勤務表の時間より多いことです。",
    "職場へ行くのに時間がかかり、身支度にも時間がかかります。帰り道、夜に見る仕事の連絡、消耗して何もできない夜も同じです。さらに、仕事があるからこそ口座から出ていくお金があります。交通費、駐車場代、外食のランチ、通勤用の服、朝をしのぐためのコーヒー。",
    "その両方を引いた残りが本当の時給です。多くの会社員では給与明細より 30〜45% 低くなります。つまり、たいていの値段は見かけよりずっと多くの時間を消費しています。",
  ],
  wageExampleTitle: "計算してみた例",
  wageExampleRows: [
    { label: "手取り", value: "週 $962" },
    { label: "有給労働時間", value: "週 40 時間" },
    { label: "額面の時給", value: "$24.04 / 時" },
    { label: "通勤 + 身支度", value: "週 9 時間" },
    { label: "仕事専用の出費", value: "週 $261" },
    { label: "本当の時給", value: "$14.30 / 時" },
  ],
  wageExampleNote:
    "同じ仕事、同じ給与明細で、時給は 41% 下がりました。$200 の買い物は 8 時間ではなく 14 時間分です。上のツールに自分の数字を入れると、差はたいてい想像より大きくなります。",
  scoreSectionTitle: "スコアの仕組み",
  scoreSectionIntro:
    "100点を6項目に配分しています。ブラックボックスはありません。重み付けに納得できなければ、紙の上で計算し直せます。",
  scoreRows: [
    {
      name: "1回あたりのコスト",
      points: "25点",
      body: "価格 ÷ 現実的な使用回数。1回100円台なら満点、1回2,500円を超えるとほぼ0点です。冬じゅう着るコートと、結婚式で一度だけ着るコートを分けるのがこの項目です。",
    },
    {
      name: "労働時間に換算した値段",
      points: "20点",
      body: "価格 ÷ 本当の時給。1時間未満ならほぼ無感覚。1つの物に丸1週間の労働は、後から振り返るとまず正当化できません。",
    },
    {
      name: "重複していない",
      points: "15点",
      body: "同じ物がまだ使える状態で家にあることは、新しい買い物が1か月で不用品になる最大の原因です。",
    },
    {
      name: "お金の出どころ",
      points: "15点",
      body: "生活に影響しない余裕資金なら満点。クレジットや後払いは0点で、合計も49点で頭打ちになります。",
    },
    {
      name: "待った期間",
      points: "15点",
      body: "数か月続いている欲しさと、20分前の広告で生まれた欲しさはまったく別物です。時間はもっとも安いフィルターです。",
    },
    {
      name: "置き場所がある",
      points: "10点",
      body: "物には居場所が要ります。置き場所が決まっていない物は、どれだけ安く買えても初日から散らかりです。",
    },
  ],
  faqTitle: "買うべきか：よくある質問",
  faqs: [
    {
      question: "スコアはどう計算していますか？",
      answer:
        "100点を6項目に配分します。1回あたりのコスト25点、本当の時給で測った労働時間20点、似た物をすでに持っているか15点、お金の出どころ15点、どのくらい前から欲しいか15点、置き場所を決めているか10点です。75点以上は買い、55〜74点は一番弱い項目を先に直す、35〜54点は待つ、35点未満は正直な答えは「買わない」です。",
    },
    {
      question: "1回あたりのコストはいくらなら良いですか？",
      answer:
        "日常的に使う物なら1回あたり150円未満は優秀、1,500円を超えるなら考え直す価値があります。特別な日の物は別のものさしで、スーツを5回着て1回6,000円なら普通です。よくある失敗は、特別な日の物を日常の基準で測ってしまうことです。",
    },
    {
      question: "cost per use と cost per wear は同じですか？",
      answer:
        "式は同じで、cost per wear は衣類版の呼び方です。服の値段を判断するなら cost per wear 計算機のほうが向いています。日常着と特別な日の服を分け、30-wear test も使えます。",
    },
    {
      question: "セール中なら答えは変わりますか？",
      answer:
        "価格の欄を通してだけ変わります。割引は1回あたりのコストと必要な労働時間を下げ、スコアもその分動きます。ただし割引でも変わらないことが3つあります。すでに持っているか、置き場所があるか、値札を見る前から欲しかったか。この3つで合計40点を占めているのはそのためです。",
    },
    {
      question: "買うまでどのくらい待つべきですか？",
      answer:
        "少額でなければ30日というのが多くの人がたどり着く答えで、このツールも同じ立場です。数か月欲しかったなら満点、今朝知ったばかりなら0点。日付を添えてリストに書き、あとで見直してください。1か月生き延びた物は買う価値があり、残りは自然と答えを出してくれます。",
    },
    {
      question: "入力内容は保存されますか？",
      answer:
        "入力はブラウザーの local storage に保存されます。結果を見るボタンを押すと計算し、入力の編集だけでは結果は変わりません。共有リンクには商品、通貨、スコア、1回のコスト、購入に必要な労働時間だけが含まれます。収入、支出、労働スケジュール、各回答は含まれません。ブラウザーのデータを消しても、共有済みの結果は消えません。",
    },
  ],
  relatedTitle: "次に読む",
  relatedIntro:
    "買わないのは簡単なほうの半分です。すでに家にある物はこちらで：",
  relatedLinks: [
    { href: "/cost-per-wear-calculator", label: "cost per wear 計算機" },
    { href: "/things-to-stop-buying", label: "買うのをやめたい10のもの" },
    { href: "/decluttering-decision-guide", label: "迷う物のための判断ガイド" },
    {
      href: "/declutter-checklist",
      label: "インタラクティブ片付けチェックリスト",
    },
  ],
};

const copies: Record<string, BuyCopy> = { en, zh, ja, es, de };

export function getBuyCopy(locale: string): BuyCopy {
  return copies[locale] ?? en;
}
