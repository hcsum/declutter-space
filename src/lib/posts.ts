export const posts = [
  {
    slug: "should-i-buy-iphone-duo",
    title: "Should I Buy iPhone Duo?",
    subtitle:
      "The $1,999 question: a genuinely useful pocket tablet, or an expensive way to replace a phone that still works?",
    excerpt:
      "What early reviews reveal, what the folding screen really adds, and how to work out whether switching makes financial sense for you.",
    category: "Mindful spending",
    publishedAt: "2026-11-06",
    dateLabel: "November 6, 2026",
    readingTime: "10 min read",
    image: {
      src: "/iphone-duo.jpg",
      width: 1272,
      height: 814,
      alt: "Apple iPhone Duo shown closed, fully open, and partially folded in Star White",
      credit: "Apple",
      source: "https://www.apple.com/iphone-duo/",
    },
  },
] as const;

export const iphoneDuoPost = posts[0];
