export interface SpecialChecklistSection {
  heading: string;
  note?: string;
  items: string[];
}

export interface RetentionRow {
  category: string;
  keepFor: string;
  action: string;
}

export const de50DingeCategories: SpecialChecklistSection[] = [
  {
    heading: "Küche & Vorratsschrank (1–10)",
    items: [
      "Einzelne Vorrats- oder Tupperdosen ohne passenden Deckel",
      "Abgelaufene Lebensmittel, Soßen und Backzutaten im Schrank",
      "Steinharte oder seit Jahren ungenutzte Gewürze",
      "Doppelte Flaschenöffner, Schäler oder Kochlöffel",
      "Werbe-Tassen und angeschlagene Gläser",
      "Stumpfe Messer, die niemand mehr schärfen lässt",
      "Löchrige Geschirrtücher und abgenutzte Topflappen",
      "Überquellende Plastiktüten- und Stoffbeutel-Sammlungen (auf 3 reduzieren)",
      "Kochbücher, aus denen du noch nie gekocht hast",
      "Verbogene Backformen und ungenutzte Ausstechformen",
    ],
  },
  {
    heading: "Badezimmer & Kosmetik (11–20)",
    items: [
      "Abgelaufene Sonnencreme aus vergangenen Sommern",
      "Cremes, Seren und Make-up, die seit über einem Jahr liegen",
      "Hotel-Miniproben, die du im Alltag nie aufbrauchst",
      "Eingetrocknete Nagellacke und alte Mascara",
      "Alte Zahnbürsten, die sich als Putzwerkzeug stapeln",
      "Ausgeleierte Haargummis und beschädigte Bürsten",
      "Fast leere Shampoo- oder Duschgelflaschen am Wannenrand",
      "Abgelaufene Medikamente und Verbandsmaterial (sachgerecht entsorgen)",
      "Fleckige oder harte Handtücher (z. B. fürs Tierheim spenden)",
      "Parfümproben mit Düften, die du nicht magst",
    ],
  },
  {
    heading: "Kleidung & Accessoires (21–30)",
    items: [
      "Einzelne Socken, deren Partner seit Wochen fehlt",
      "Löchrige Socken und Unterwäsche mit ausgeleiertem Bund",
      "Kleidung, die nicht mehr passt oder sich unbequem anfühlt",
      "Kaputte Schuhe, die seit Monaten auf den Schuster warten",
      "Ersatzknöpfe und Stoffreste von längst aussortierter Kleidung",
      "Gürtel mit defekter Schnalle oder brüchigem Material",
      "Handtaschen und Rucksäcke, die du seit einem Jahr nicht trägst",
      "Modeschmuck, der angelaufen ist oder nicht mehr zu dir passt",
      "Zerkratzte oder unbequeme Sonnenbrillen",
      "Dünne Draht- oder kaputte Kunststoff-Kleiderbügel",
    ],
  },
  {
    heading: "Papierkram, Büro & Technik (31–40)",
    items: [
      "Kugelschreiber, Textmarker und Stifte, die nicht mehr schreiben",
      "Vollgeschriebene Notizblöcke mit veralteten Zetteln",
      "Kalender und Terminplaner aus vergangenen Jahren",
      "Alte Eintrittskarten, Flugtickets und Kassenbons ohne Garantie",
      "Garantiebelege für Geräte, die du nicht mehr besitzt",
      "Papier-Bedienungsanleitungen (fast alle gibt es als PDF online)",
      "Alte Zeitschriften, Kataloge und Werbebroschüren",
      "Veraltete Ladekabel und Netzteile ohne passendes Gerät",
      "Alte Handyhüllen und Displayschutzfolien für frühere Smartphones",
      "CDs, DVDs oder Spiele, für die du kein Abspielgerät mehr hast",
    ],
  },
  {
    heading: "Wohnzimmer, Flur & Kramschublade (41–50)",
    items: [
      "Heruntergebrannte Kerzenstummel und leere Kerzengläser",
      "Deko-Stücke, die dir eigentlich nicht mehr gefallen",
      "Vertrocknete Zimmerpflanzen und überzählige Übertöpfe",
      "Ausgeblichene Kissenbezüge und fleckige Tischsets",
      "Leere Originalkartons von Elektrogeräten nach Ablauf der Rückgabefrist",
      "Alte Schlüssel, die zu keinem Schloss mehr gehören",
      "Übrig gebliebene Partydeko und vertrocknete Luftballons",
      "Werbe-Magnete am Kühlschrank ohne Funktion",
      "Kaffeekapseln oder Teesorten, die niemand im Haushalt trinkt",
      "Kleinkram aus der Kramschublade (Gummibänder, unbekannte Plastikteile)",
    ],
  },
];

export const thirtyDayChallengeWeeks: {
  weekTitle: string;
  subtitle: string;
  days: { day: number; task: string; minutes: string }[];
}[] = [
  {
    weekTitle: "Week 1: Quick Wins & Visible Surfaces",
    subtitle: "Build momentum with low-emotion spots you see every day.",
    days: [
      { day: 1, task: "Wallet, purse, or everyday bag (trash receipts & expired cards)", minutes: "5 min" },
      { day: 2, task: "Entryway drop zone (stray keys, mail, worn-out shoes)", minutes: "10 min" },
      { day: 3, task: "Nightstand top & drawer (old cups, dead cords, unread flyers)", minutes: "10 min" },
      { day: 4, task: "Kitchen junk drawer (dead pens, mystery parts, expired coupons)", minutes: "15 min" },
      { day: 5, task: "Coffee table & sofa side tables (old magazines, broken coasters)", minutes: "10 min" },
      { day: 6, task: "Car console, glovebox & door pockets", minutes: "10 min" },
      { day: 7, task: "Drop off Week 1 donations & take trash out", minutes: "10 min" },
    ],
  },
  {
    weekTitle: "Week 2: Kitchen & Bathroom Basics",
    subtitle: "Clear expired items and duplicates without emptying every cabinet.",
    days: [
      { day: 8, task: "Refrigerator door & condiment shelves (toss expired sauces)", minutes: "10 min" },
      { day: 9, task: "Spice rack & baking shelf (toss clumped or stale spices)", minutes: "10 min" },
      { day: 10, task: "Food storage containers (recycle lidless tubs & warped lids)", minutes: "10 min" },
      { day: 11, task: "Mugs, water bottles & travel tumblers (keep only favorites)", minutes: "10 min" },
      { day: 12, task: "Cooking utensils drawer (let go of duplicates & melted tools)", minutes: "10 min" },
      { day: 13, task: "Bathroom counter & shower ledge (empty bottles & unused samples)", minutes: "10 min" },
      { day: 14, task: "Medicine cabinet & cosmetics (expired meds, dried makeup)", minutes: "15 min" },
    ],
  },
  {
    weekTitle: "Week 3: Closet, Linens & Bedroom",
    subtitle: "One narrow clothing category per day—never dump the whole closet.",
    days: [
      { day: 15, task: "Socks & underwear drawer (toss singles, holes, stretched elastic)", minutes: "10 min" },
      { day: 16, task: "Everyday T-shirts & loungewear (remove stained or shrunk pieces)", minutes: "15 min" },
      { day: 17, task: "Shoes by the door & closet floor (worn-out or painful pairs)", minutes: "10 min" },
      { day: 18, task: "Coats, scarves & seasonal accessories", minutes: "10 min" },
      { day: 19, task: "Towels & bed sheets (keep 2 sets per bed; donate extras)", minutes: "15 min" },
      { day: 20, task: "Broken hangers, spare buttons & dry-cleaning bags", minutes: "5 min" },
      { day: 21, task: "Bag up Week 3 clothing donations & place in trunk", minutes: "10 min" },
    ],
  },
  {
    weekTitle: "Week 4: Paper, Digital & Reset",
    subtitle: "Tackle the quiet clutter that drains focus and storage.",
    days: [
      { day: 22, task: "Mail pile & counter paperwork (recycle junk, shred old slips)", minutes: "15 min" },
      { day: 23, task: "Instruction manuals & expired warranties", minutes: "10 min" },
      { day: 24, task: "Charging cables, dead batteries & old phone cases", minutes: "10 min" },
      { day: 25, task: "Phone screenshots & blurry camera roll photos", minutes: "15 min" },
      { day: 26, task: "Unused phone apps & noisy push notifications", minutes: "10 min" },
      { day: 27, task: "Computer Downloads folder & desktop icons", minutes: "10 min" },
      { day: 28, task: "Bookshelf quick scan (books you know you won't read again)", minutes: "15 min" },
      { day: 29, task: "Under-sink cleaning supplies (toss dried sponges & empty sprays)", minutes: "10 min" },
      { day: 30, task: "Final donation run + 10-minute whole-home walk-through", minutes: "15 min" },
    ],
  },
];

export const digitalDeclutterPhases: SpecialChecklistSection[] = [
  {
    heading: "Phase 1: Back Up & Check Storage (5 min)",
    note: "Always back up before bulk deleting.",
    items: [
      "Check Settings > Storage to see which apps or media use the most space",
      "Verify automatic cloud backup (iCloud / Google Photos) or plug in an external drive",
      "Run any pending OS or security updates so cleanup tools work smoothly",
    ],
  },
  {
    heading: "Phase 2: Camera Roll, Screenshots & Videos (15 min)",
    note: "Biggest storage win on most phones.",
    items: [
      "Open the Screenshots album and bulk-delete old receipts, memes, QR codes & recipes",
      "Delete blurry shots, accidental pocket photos, and duplicate burst photos",
      "Sort videos by file size; offload keepers and delete clips you no longer need",
      "Empty the Recently Deleted / Trash album to actually reclaim storage",
    ],
  },
  {
    heading: "Phase 3: Apps, Home Screen & Notifications (10 min)",
    items: [
      "Delete apps you haven't opened in the last 6 months (especially trial & travel apps)",
      "Turn off push notifications for shopping, news, and social apps that interrupt you",
      "Keep only daily essentials on Page 1; group the rest into 4–6 clear folders",
    ],
  },
  {
    heading: "Phase 4: Downloads, Files, Notes & Messages (15 min)",
    items: [
      "Clear phone & laptop Downloads folders (old PDFs, installers, boarding passes)",
      "Delete temporary grocery lists and scratch notes; move keepers into 3–5 folders",
      "Delete old 2FA verification texts and heavy media threads in messaging apps",
      "Clear listened-to voicemails and outdated calendar invites",
    ],
  },
  {
    heading: "Phase 5: Inbox, Browser & Monthly Habit (10 min)",
    items: [
      "Unsubscribe from 10 promotional newsletters instead of just archiving them",
      "Close stale mobile & desktop browser tabs; remove dead bookmarks",
      "Set a 15-minute calendar reminder on the 1st of each month for screenshots & Downloads",
    ],
  },
];

export const overwhelmedResetPhases: SpecialChecklistSection[] = [
  {
    heading: "Minutes 0–3: Shrink the Target",
    note: "Do NOT empty a whole closet or room.",
    items: [
      "Pick ONE micro-zone you can reach with both hands (one drawer, one shelf, one counter)",
      "Grab 3 things only: a trash bag, a relocation basket, and a 15-minute timer",
      "Give yourself permission to stop the moment the timer rings",
    ],
  },
  {
    heading: "Minutes 3–12: The 3-Pass Sprint",
    note: "Stay in one spot—do not wander into other rooms.",
    items: [
      "Pass 1 — Trash first (2 min): pull out wrappers, broken items, empty bottles & junk mail",
      "Pass 2 — Foreign items (3 min): drop anything that belongs in another room into your basket",
      "Pass 3 — Obvious nos (4 min): toss or bag duplicates, expired goods, and things you dislike",
      "Unsure about an item? Skip it and leave it for later—momentum beats perfection",
    ],
  },
  {
    heading: "Minutes 12–15: Close the Loop",
    note: "Finish clean so the space actually feels better.",
    items: [
      "Tie up the trash bag and take it to the outside bin right away",
      "Walk the relocation basket around once to drop items in their proper rooms",
      "Stop when the timer rings—celebrate the finished micro-zone",
    ],
  },
];

export const overwhelmedMicroZones: string[] = [
  "Kitchen junk drawer",
  "Refrigerator door shelves",
  "Your wallet, purse, or backpack",
  "Top of your nightstand",
  "One bathroom counter or shelf",
  "Entryway shoe mat or drop bowl",
  "Car front seat & center console",
  "Desktop surface around your keyboard",
];

export const paperworkRetentionRows: RetentionRow[] = [
  {
    category: "Junk mail, catalogs & flyers",
    keepFor: "0 days",
    action: "Recycle immediately; shred pre-approved credit offers",
  },
  {
    category: "Everyday store & ATM receipts",
    keepFor: "30–90 days",
    action: "Toss after return window closes or statement matches",
  },
  {
    category: "Utility & phone bills (personal)",
    keepFor: "1 month",
    action: "Discard once next bill confirms payment (7 yrs if tax-deductible)",
  },
  {
    category: "Pay stubs & bank statements",
    keepFor: "1 year",
    action: "Shred after reconciling with annual W-2 / year-end summary",
  },
  {
    category: "Product warranties & high-value receipts",
    keepFor: "While owned",
    action: "Staple receipt to warranty; toss when item is replaced or sold",
  },
  {
    category: "Instruction manuals",
    keepFor: "Digital only",
    action: "Recycle paper manuals (PDFs exist online); keep only major appliances",
  },
  {
    category: "Tax returns & supporting records",
    keepFor: "7 years",
    action: "Keep W-2s, 1099s, deduction receipts; check local tax rules",
  },
  {
    category: "Insurance policies & vehicle records",
    keepFor: "While active",
    action: "Replace old policy when renewal arrives; keep car records until sold",
  },
  {
    category: "Home purchase & improvement receipts",
    keepFor: "While you own home",
    action: "Needed for capital gains / cost basis and insurance claims",
  },
  {
    category: "Vital & legal records",
    keepFor: "Forever",
    action: "Birth/marriage certificates, deeds, wills, passports in fireproof safe",
  },
];

export const paperworkPurgeSteps: string[] = [
  "Gather loose paper piles into ONE box or table—do not sort while gathering",
  "Recycle obvious junk mail, magazines, and expired flyers first (cuts pile by ~40%)",
  "Pull out Vital / Legal / Tax documents into one clearly labeled 'Keep Safe' folder",
  "Match warranties to items you still own; recycle manuals for everyday gadgets",
  "Drop 'not sure' papers into a dated 'Review — [Next Year]' folder; shred unopened after 12 months",
  "Switch remaining recurring bills to paperless e-statements to stop the pile returning",
];

export const afterDeathChecklistPhases: SpecialChecklistSection[] = [
  {
    heading: "Phase 1: Pause & Urgent Basics (First 30–90 Days)",
    note: "Grief impairs decision-making—postpone sentimental items if you can.",
    items: [
      "Clear perishable food, plants, trash, and secure the home (locks, mail forwarding)",
      "Give yourself permission to delay personal belongings for 30 to 90 days",
      "Agree on one family point person so decisions don't happen in conflicting pieces",
    ],
  },
  {
    heading: "Phase 2: Secure Important Documents First",
    note: "Keep all paperwork in one lockable bin until the estate and taxes are settled.",
    items: [
      "Legal & vital: Will/trust, certified death certificates, birth/marriage certificates, IDs, DD-214",
      "Financial & assets: Bank/investment statements, retirement accounts, property deeds, vehicle titles",
      "Debts & recurring bills: Credit cards, loans, utilities, subscriptions, past 3 years of tax returns",
      "Insurance: Life, health, home, and auto policies",
    ],
  },
  {
    heading: "Phase 3: Adapted 4-Box Method for Belongings",
    items: [
      "Box 1 — Keep / Family Distribution: tag items with the recipient's name and handoff date",
      "Box 2 — Donate / Gift: clean everyday clothes, kitchenware & books; move boxes out promptly",
      "Box 3 — Sell / Consign: valuables or furniture only; set a 2-week deadline before donating",
      "Box 4 — Trash / Shred: expired pantry goods, broken items, and confirmed junk mail",
    ],
  },
  {
    heading: "Phase 4: Room Order (Least to Most Emotional)",
    items: [
      "Start with high-volume, low-emotion zones: kitchen pantry, utility closets, garage",
      "Move next to guest rooms, bathrooms, and shared living spaces",
      "Save master bedroom, home office, photos, and personal keepsakes for last",
      "Set aside a small 'Revisit Later' box for anything that feels too heavy today",
    ],
  },
];
