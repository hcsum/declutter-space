import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { ArrowLeftIcon, ArrowRightIcon } from "@heroicons/react/24/outline";
import { JsonLd } from "@/components/json-ld";
import { iphoneDuoPost as post } from "@/lib/posts";
import { siteUrl } from "@/lib/site";

const path = `/posts/${post.slug}`;
const description =
  "Should you switch to iPhone Duo? Compare keeping, repairing, and replacing your phone, calculate the real upgrade cost, and try the Should I Buy It tool.";

export const metadata: Metadata = {
  title: `${post.title} The Economics of Switching | DeclutterYourHome`,
  description,
  alternates: { canonical: path },
  openGraph: {
    type: "article",
    title: post.title,
    description,
    url: path,
    publishedTime: post.publishedAt,
    images: [
      {
        url: post.image.src,
        width: post.image.width,
        height: post.image.height,
        alt: post.image.alt,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: post.title,
    description,
    images: [post.image.src],
  },
};

const sections = [
  ["start-with-your-phone", "Start with the phone you own"],
  ["what-the-fold-adds", "What are you paying extra for?"],
  ["what-reviewers-found", "What early reviews reveal"],
  ["run-the-numbers", "Run the three-way comparison"],
  ["deals-and-trade-ins", "Read the deal, not the headline"],
  ["use-the-tool", "Use Should I Buy It?"],
  ["the-verdict", "So, should you switch?"],
] as const;

const comparison = [
  ["Spending over 3 years", "$200", "$1,200", "$2,400"],
  ["Sell / trade in your current phone now", "$0", "−$300", "−$300"],
  ["Estimated resale at the end", "−$100", "−$300", "−$400"],
  ["Net 3-year ownership cost", "$100", "$600", "$1,700"],
] as const;

export default function IphoneDuoArticle() {
  return (
    <main className="mx-auto max-w-6xl px-5 pb-20 pt-24 text-on-surface dark:text-gray-100 sm:px-8 md:pb-28 md:pt-32">
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "BlogPosting",
          headline: post.title,
          description,
          image: `${siteUrl}${post.image.src}`,
          datePublished: post.publishedAt,
          dateModified: post.publishedAt,
          author: {
            "@type": "Organization",
            name: "DeclutterYourHome",
            url: siteUrl,
          },
          publisher: {
            "@type": "Organization",
            name: "DeclutterYourHome",
            url: siteUrl,
          },
          mainEntityOfPage: `${siteUrl}${path}`,
          inLanguage: "en",
        }}
      />
      <Link
        href="/posts"
        className="inline-flex min-h-11 items-center gap-2 text-sm font-medium text-primary underline-offset-4 hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary dark:text-emerald-300"
      >
        <ArrowLeftIcon aria-hidden="true" className="h-4 w-4" />
        All posts
      </Link>

      <article>
        <header className="mt-8 border-b border-outline-variant/60 pb-10 dark:border-gray-700 md:mt-12 md:pb-14">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-primary dark:text-emerald-300">
            {post.category} / The upgrade question
          </p>
          <h1 className="mt-5 max-w-4xl text-4xl font-semibold leading-[1.08] tracking-[-0.05em] sm:text-6xl md:text-7xl">
            {post.title}
          </h1>
          <p className="mt-6 max-w-2xl text-xl leading-8 text-on-surface-variant dark:text-gray-400 md:text-2xl md:leading-9">
            {post.subtitle}
          </p>
          <p className="mt-7 text-sm text-on-surface-variant dark:text-gray-400">
            By DeclutterYourHome
            <span className="mx-2" aria-hidden="true">
              ·
            </span>
            <time dateTime={post.publishedAt}>{post.dateLabel}</time>
            <span className="mx-2" aria-hidden="true">
              ·
            </span>
            {post.readingTime}
          </p>
        </header>

        <figure className="mt-8 md:mt-10">
          <div className="overflow-hidden rounded-2xl bg-white px-4 py-6 sm:px-10 sm:py-8">
            <Image
              src={post.image.src}
              alt={post.image.alt}
              width={post.image.width}
              height={post.image.height}
              sizes="(min-width: 1152px) 1008px, 100vw"
              priority
              className="mx-auto h-auto max-h-[500px] w-full object-contain"
            />
          </div>
          <figcaption className="mt-3 text-xs leading-6 text-on-surface-variant dark:text-gray-400">
            One device, several ways to use it. The question is which ones you
            will actually need. Product image:{" "}
            <a
              href={post.image.source}
              className="underline underline-offset-4 hover:text-primary dark:hover:text-emerald-300"
            >
              {post.image.credit}
            </a>
            .
          </figcaption>
        </figure>

        <div className="mt-10 grid items-start gap-10 lg:mt-14 lg:grid-cols-[210px_minmax(0,1fr)] lg:gap-16">
          <nav
            aria-label="In this article"
            className="border-b border-outline-variant/60 pb-8 dark:border-gray-700 lg:border-b-0 lg:pb-0"
          >
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-on-surface-variant dark:text-gray-400">
              In this article
            </p>
            <ol className="mt-4 grid gap-1 sm:grid-cols-2 lg:grid-cols-1">
              {sections.map(([id, label], index) => (
                <li key={id}>
                  <a
                    href={`#${id}`}
                    className="flex min-h-11 gap-3 py-2 text-sm leading-6 text-on-surface-variant transition-colors hover:text-primary focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary dark:text-gray-400 dark:hover:text-emerald-300"
                  >
                    <span className="font-mono text-xs leading-6 text-primary dark:text-emerald-300">
                      0{index + 1}
                    </span>
                    {label}
                  </a>
                </li>
              ))}
            </ol>
          </nav>

          <div className="min-w-0 max-w-3xl">
            <aside
              aria-label="The short answer"
              className="mb-10 rounded-2xl bg-surface-container-low p-6 dark:bg-gray-800 sm:p-8"
            >
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-primary dark:text-emerald-300">
                The short answer
              </p>
              <p className="mt-3 text-lg leading-8">
                If your current phone still handles your day, keeping it is
                usually the cheaper move. iPhone Duo makes more sense when you
                need a replacement anyway, will regularly use its larger folding
                screen, and can afford the premium over a conventional phone.
              </p>
            </aside>

            <div className="prose prose-lg max-w-none prose-headings:font-semibold prose-headings:tracking-tight prose-headings:text-on-surface prose-h2:mt-12 prose-h2:scroll-mt-24 prose-h2:text-2xl prose-h2:leading-tight prose-h3:text-xl prose-p:leading-8 prose-a:font-medium prose-a:text-primary prose-a:decoration-primary/40 prose-a:underline-offset-4 hover:prose-a:decoration-primary prose-blockquote:border-primary prose-strong:text-on-surface dark:prose-invert dark:prose-headings:text-gray-100 dark:prose-a:text-emerald-300 dark:prose-strong:text-gray-100">
              <p>
                Picture your next train ride: a booking open on one side of your
                screen, a map on the other. Or a quiet half-hour reading without
                pulling a tablet out of your bag. That is the appeal of iPhone
                Duo—not another incrementally faster phone, but more room to do
                things on the device you already carry everywhere.
              </p>
              <p>
                Apple describes{" "}
                <a href="https://www.apple.com/iphone-duo/">iPhone Duo</a> as
                its first foldable iPhone, with a 7.6-inch inner display and
                Split View for two apps side by side. Those are useful
                capabilities to evaluate, not proof that you need an upgrade. At{" "}
                <a href="https://www.apple.com/shop/buy-iphone/iphone-duo">
                  $1,999 for the 256GB model on Apple’s U.S. store
                </a>
                , before tax, it also asks a much bigger question than “is the
                screen nice?” Is it worth replacing <em>your</em> phone to get
                it?
              </p>
              <p>
                We looked at Apple’s specifications and early independent
                reviews to separate the genuinely useful changes from the
                excitement of a new format. This is a buying analysis, not our
                own hands-on test.
              </p>

              <h2 id="start-with-your-phone">
                1. Start with the phone you own
              </h2>
              <p>
                Before comparing new models, write down what your current phone
                cannot do. Be specific: it dies before your commute ends, an
                essential app no longer works, the screen is damaged, or reading
                work documents is genuinely difficult. “It feels old” is a
                different problem from “it no longer meets my needs.”
              </p>
              <p>
                If battery life is the main issue, get a battery-service quote
                before pricing a whole new phone. If storage is tight, check
                what is taking up space. If security updates have ended or
                repairs will not restore reliable use, replacement becomes
                easier to justify. Check support and service options for your
                exact model.
              </p>
              <p>
                <a href="https://www.apple.com/batteries/service-and-recycling/">
                  Apple’s battery-service guidance
                </a>{" "}
                makes an important distinction: rechargeable batteries have a
                limited lifespan, and frequent charging can be a reason to
                service the battery. It does not automatically mean the rest of
                your phone needs replacing. Ask what a repair buys you in usable
                months, not just what it costs today.
              </p>
              <p>
                Your original purchase price is a sunk cost. You cannot recover
                it by keeping the phone or by buying another. What matters now
                is the cost of each option from today onward, including repairs,
                the money you could receive by selling, and how long each device
                is likely to remain useful.
              </p>

              <h2 id="what-the-fold-adds">2. What are you paying extra for?</h2>
              <p>
                Separate the need for a working phone from the desire for a
                folding one. Calls, messages, maps, payments, and everyday
                photos may already be covered by what you own—or by a less
                expensive replacement.
              </p>
              <p>
                The Duo’s larger screen has a stronger case if you regularly
                read documents, compare information across two apps, or want a
                larger viewing surface without carrying a separate device. Try
                your actual apps and your usual tasks before assuming the format
                saves time. A feature you use twice on launch weekend is
                different from a feature that improves every working day.
              </p>
              <p>
                If it genuinely lets you skip a tablet purchase you had already
                planned, count the avoided expense. If you keep your tablet
                anyway, there is no saving to count. Likewise, ten minutes of
                nicer browsing is a benefit, but it is not automatically ten
                minutes of extra income.
              </p>
              <blockquote>
                <p>
                  The right comparison is not “new phone versus nothing.” It is
                  “new phone versus the best realistic alternative.”
                </p>
              </blockquote>

              <h2 id="what-reviewers-found">3. What early reviews reveal</h2>
              <p>
                The interesting disagreement is not whether the Duo is exciting.
                It is whether the new possibilities outweigh the everyday
                compromises.
              </p>
              <h3>The big screen earns its keep when your apps use it</h3>
              <p>
                In his{" "}
                <a href="https://www.wired.com/review/apple-iphone-duo/">
                  October 21 WIRED review
                </a>
                , Julian Chokkattu praised the hinge, matte inner display, and
                useful multitasking, but found that some apps still appeared
                with black bars. He also noted limits such as a fixed 50–50
                split between two apps. His advice to give developers time
                matters economically: buying early means paying now for an
                experience that may still be improving.
              </p>
              <p>
                <a href="https://www.androidcentral.com/phones/apple-iphone/apple-iphone-duo-review">
                  Android Central’s November 4 review
                </a>{" "}
                offers the more enthusiastic counterpoint. Nirave Gondhia found
                value in reading, remote access to his Mac, and working while
                traveling. That is a more persuasive reason to pay a premium
                than a generic claim that folding phones make everyone more
                productive. His workload may justify it; yours might not. App
                behavior can change with updates, so check the versions you will
                actually use.
              </p>
              <h3>More expensive does not mean better at everything</h3>
              <p>
                <a href="https://www.apple.com/iphone-duo/specs/">
                  Apple’s specifications
                </a>{" "}
                list a 254g device, Touch ID in the side button, and two rear
                cameras: main and ultrawide. There is a 2x optical-quality crop,
                but no separate long-range telephoto camera. If you photograph
                school performances or distant subjects with a Pro iPhone’s
                zoom, compare those shots before treating the Duo as an
                all-round upgrade. Try unlocking it with your usual hand, too.
              </p>
              <p>
                Both reviews praised battery life, which is encouraging. But
                days or weeks of testing cannot establish years of hinge and
                inner-screen durability. Get the actual local repair and cover
                terms rather than assuming either that it will break or that an
                IP rating removes the risk.
              </p>
              <h3>
                A five-minute store test is worth more than another spec sheet
              </h3>
              <ul>
                <li>
                  <strong>Read something real.</strong> Open the kind of
                  document or article you struggle with on your current phone.
                  Does the wider view help at a comfortable text size?
                </li>
                <li>
                  <strong>Try your app pair.</strong> A map and booking, email
                  and calendar, or notes and a browser. Check whether both
                  remain useful side by side.
                </li>
                <li>
                  <strong>Use it closed.</strong> Type a reply, unlock it, and
                  hold it for a few minutes. Most quick phone tasks still need
                  to feel quick.
                </li>
                <li>
                  <strong>Test what you might lose.</strong> Take the zoom photo
                  you normally take and check your usual grip and accessory fit.
                </li>
              </ul>
              <p>
                If you leave thinking “I would use that every day,” you have
                something to price. If the benefit only appears in someone
                else’s demo, waiting is a perfectly reasonable result.
              </p>

              <h2 id="run-the-numbers">4. Run the three-way comparison</h2>
              <p>
                Compare keeping or repairing your phone, buying a suitable
                conventional replacement, and buying iPhone Duo over the{" "}
                <strong>same period</strong>. Three years is a useful example,
                but use a shorter horizon if that is how long you realistically
                keep phones.
              </p>
              <p>
                Start with the full cost: checkout price including tax,
                accessories you actually need, financing charges, cover or
                repairs, and any increase in your mobile plan. Subtract a real
                trade-in or sale value, then a conservative estimate of the
                device’s resale value at the end. Do not count the same credit
                twice.
              </p>
              <p>
                For a current price anchor, Apple’s U.S. store lists the Duo
                from $1,999 and iPhone 18 Pro from $1,199—a starting-price gap
                of $800 before tax, accessories, or differences in
                configuration. That is not the same as your net upgrade cost,
                but it shows why “I need a new iPhone” and “I need a Duo” are
                separate decisions.
              </p>
            </div>

            <figure className="my-8">
              <figcaption className="mb-4 text-sm leading-6 text-on-surface-variant dark:text-gray-400">
                <strong className="font-semibold text-on-surface dark:text-gray-100">
                  An illustrative 3-year budget.
                </strong>{" "}
                All amounts below are fictional USD assumptions, not Apple
                prices, repair quotes, or resale forecasts. Spending includes
                tax, accessories, and assumed running costs; mobile-plan costs
                are assumed equal.
              </figcaption>
              <div
                role="region"
                aria-label="Phone ownership cost comparison"
                tabIndex={0}
                className="overflow-x-auto rounded-xl border border-outline-variant/60 focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary dark:border-gray-700"
              >
                <table className="w-full min-w-[580px] border-collapse text-left text-sm">
                  <thead className="bg-surface-container-low dark:bg-gray-800">
                    <tr>
                      <th scope="col" className="px-5 py-4 font-semibold">
                        From today onward
                      </th>
                      <th
                        scope="col"
                        className="px-4 py-4 text-right font-semibold"
                      >
                        Keep / repair
                      </th>
                      <th
                        scope="col"
                        className="px-4 py-4 text-right font-semibold"
                      >
                        Conventional phone
                      </th>
                      <th
                        scope="col"
                        className="px-4 py-4 text-right font-semibold"
                      >
                        iPhone Duo
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-outline-variant/50 dark:divide-gray-700">
                    {comparison.map(([label, ...values], index) => (
                      <tr
                        key={label}
                        className={
                          index === comparison.length - 1
                            ? "bg-primary/5 font-semibold dark:bg-emerald-200/10"
                            : ""
                        }
                      >
                        <th scope="row" className="px-5 py-4 font-medium">
                          {label}
                        </th>
                        {values.map((value, column) => (
                          <td
                            key={column}
                            className="px-4 py-4 text-right tabular-nums"
                          >
                            {value}
                          </td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <p className="mt-3 text-xs leading-6 text-on-surface-variant dark:text-gray-400">
                The keep option assumes $120 in service plus $80 in other costs.
                It retains your phone until the end; both replacement options
                sell it now. Each option’s final resale value is counted once.
              </p>
            </figure>

            <div className="prose prose-lg max-w-none prose-headings:font-semibold prose-headings:tracking-tight prose-headings:text-on-surface prose-h2:mt-12 prose-h2:scroll-mt-24 prose-h2:text-2xl prose-h2:leading-tight prose-h3:text-xl prose-p:leading-8 prose-a:font-medium prose-a:text-primary prose-a:decoration-primary/40 prose-a:underline-offset-4 hover:prose-a:decoration-primary prose-strong:text-on-surface dark:prose-invert dark:prose-headings:text-gray-100 dark:prose-a:text-emerald-300 dark:prose-strong:text-gray-100">
              <p>
                In this example, choosing the Duo instead of keeping your phone
                costs an extra
                <strong> $1,600 over three years—about $44.44 a month</strong>.
                If you need a replacement anyway, the relevant premium over the
                conventional option is
                <strong> $1,100, or about $30.56 a month</strong>. These are
                ownership-cost averages, not finance offers or monthly payments.
              </p>
              <p>
                Now ask what the fold adds. At two genuinely useful large-screen
                sessions a week over three years, that is 312 sessions. The
                $1,100 premium works out to about
                <strong> $3.53 per extra-benefit session</strong>. Count the
                uses that justify the premium, rather than every time you check
                a notification.
              </p>
              <p>
                Run a less optimistic version, too. If the Duo’s final resale
                value is zero instead of $400, its net cost rises to $2,100.
                Future resale is an estimate; the checkout bill is real. You
                also need the cash upfront even if you expect to recover some of
                it years later.
              </p>

              <h2 id="deals-and-trade-ins">
                5. Read the deal, not the headline
              </h2>
              <p>
                A trade-in reduces the bill, but it does not make replacing a
                working phone free. Your existing phone is an asset you are
                giving up. Compare the actual trade-in quote with a realistic
                private-sale price, allowing for fees and effort. A lower
                trade-in offer next year is not, by itself, a reason to spend
                more now.
              </p>
              <p>
                For carrier promotions, check how long bill credits take to
                arrive, which plan is required, and what happens if you leave
                early. A hypothetical $20 monthly plan increase over 36 months
                adds $720. Subtract only the credits you expect to receive under
                the conditions you will actually meet.
              </p>
              <p>
                Distinguish buying from leasing. If you return the phone at the
                end of a lease, do not also subtract a resale value as though
                you own it. Compare total payments, fees, and any end-of-term
                buyout for the same time period. Interest-free instalments can
                change payment timing; they do not reduce the total price.
              </p>
              <p>
                Switching from Android can add costs beyond the handset. Check
                your essential apps, paid purchases, watch compatibility, cloud
                storage, and the time needed to move everything. When staying
                within iPhone, check which accessories can genuinely carry over.
                Budget for the switch you will make, not just the device.
              </p>

              <h2 id="use-the-tool">6. Put it through Should I Buy It?</h2>
              <p>
                Our{" "}
                <Link href="/en/should-i-buy-it">Should I Buy It? tool</Link>{" "}
                gives a purchase a 0–100 score and shows cost per use and hours
                of work. It also asks whether you already own something that
                does the job, where the money comes from, how long you have
                wanted it, and whether it has a place in your life.
              </p>
              <ul>
                <li>
                  <strong>Use a realistic cash price.</strong> Include the costs
                  you can identify and subtract only a confirmed trade-in or
                  sale. Do not reduce today’s cash requirement by a hoped-for
                  future resale value.
                </li>
                <li>
                  <strong>Count realistic uses.</strong> For daily use over the
                  tool’s suggested two-year window, 730 days is a starting
                  assumption. For the folding-screen premium, separately count
                  the sessions where it adds something your alternative cannot.
                </li>
                <li>
                  <strong>Enter your real wage.</strong> The tool accounts for
                  take-home pay, work-related costs, and unpaid work time. A
                  hypothetical $2,100 cash outlay at a $20 real hourly wage
                  represents 105 hours of work.
                </li>
                <li>
                  <strong>Answer the duplicate question honestly.</strong> If
                  your current phone works, say so. Daily use does not turn a
                  second version of something you already own into a necessary
                  purchase.
                </li>
              </ul>
              <p>
                The scorer is a reflection aid, not a phone-comparison engine.
                It does not model repair options, future depreciation, or
                carrier contracts for you. Use the three-way budget above
                alongside it. A low cost per day can describe an expensive,
                unnecessary upgrade just as easily as an excellent purchase.
              </p>

              <h2 id="the-verdict">7. So, should you switch?</h2>
              <h3>Keep or repair your phone if…</h3>
              <p>
                It still covers your needs, a sensible repair restores it, or
                the Duo would crowd out savings or require expensive debt. The
                cheapest useful upgrade may be a battery replacement and another
                year with what you already own.
              </p>
              <h3>Replace your phone, but compare cheaper options, if…</h3>
              <p>
                Reliability, damage, or software support makes replacement
                necessary, but you cannot name a regular use for the folding
                screen. Needing a phone does not mean needing the most unusual
                one. Include refurbished models with suitable battery condition,
                support, and warranty in the comparison.
              </p>
              <h3>Wait if the idea appeals more than today’s experience</h3>
              <p>
                If your essential apps do not yet make good use of the screen,
                set a review date after their next meaningful updates. Waiting
                buys information about compatibility and longer-term ownership.
                It does not guarantee a discount or a better next model, but it
                lets you keep using a phone you already trust while the evidence
                develops.
              </p>
              <h3>Buy iPhone Duo if…</h3>
              <p>
                You have tested the format, its distinctive features solve
                recurring problems, and the premium fits comfortably within your
                budget—even under conservative resale and repair assumptions.
                Enjoyment can be part of that decision. You do not have to label
                a discretionary purchase an investment to enjoy it.
              </p>
              <p>
                Before ordering, finish this sentence: “I am paying an extra ___
                over ___ years because it lets me ___.” If the last blank is
                concrete and the first blank feels reasonable, you have a case.
                If the answer is mostly “because it is new,” give it a little
                time. Your current phone has not become less useful just because
                a more interesting one exists.
              </p>
            </div>

            <aside className="mt-12 rounded-2xl bg-surface-container-low p-6 dark:bg-gray-800 sm:p-8">
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-primary dark:text-emerald-300">
                Before you upgrade
              </p>
              <h2 className="mt-3 text-2xl font-semibold tracking-tight">
                Make the price mean something.
              </h2>
              <p className="mt-3 text-base leading-7 text-on-surface-variant dark:text-gray-400">
                See the cost per use, the hours of work, and the questions worth
                answering before checkout.
              </p>
              <Link
                href="/en/should-i-buy-it"
                className="mt-6 inline-flex min-h-11 items-center gap-3 rounded-full bg-primary px-6 py-3 text-sm font-semibold text-on-primary transition-colors hover:bg-on-primary-fixed-variant focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary dark:bg-emerald-200 dark:text-gray-900 dark:hover:bg-emerald-300"
              >
                Try Should I Buy It?
                <ArrowRightIcon aria-hidden="true" className="h-4 w-4" />
              </Link>
            </aside>

            <footer className="mt-10 border-t border-outline-variant/60 pt-6 text-sm leading-7 text-on-surface-variant dark:border-gray-700 dark:text-gray-400">
              <h2 className="font-semibold text-on-surface dark:text-gray-100">
                Sources & assumptions
              </h2>
              <p className="mt-2">
                Researched November 6, 2026. Product features checked against{" "}
                <a
                  href="https://www.apple.com/iphone-duo/"
                  className="underline underline-offset-4 hover:text-primary dark:hover:text-emerald-300"
                >
                  Apple’s iPhone Duo overview
                </a>{" "}
                and specifications. Pricing refers to Apple’s U.S. store on that
                date, before tax; local prices and availability may differ. For
                your own budget, use current local{" "}
                <a
                  href="https://www.apple.com/shop/trade-in"
                  className="underline underline-offset-4 hover:text-primary dark:hover:text-emerald-300"
                >
                  trade-in quotes
                </a>{" "}
                and{" "}
                <a
                  href="https://support.apple.com/iphone/repair"
                  className="underline underline-offset-4 hover:text-primary dark:hover:text-emerald-300"
                >
                  repair estimates
                </a>
                . The three-year budget, plan-cost example, and hourly-wage
                example use illustrative assumptions, not repair quotes or
                guaranteed future values.
              </p>
              <ul className="mt-4 space-y-2 [&_a]:underline [&_a]:underline-offset-4 hover:[&_a]:text-primary dark:hover:[&_a]:text-emerald-300">
                <li>
                  <a href="https://www.apple.com/shop/buy-iphone/iphone-duo">
                    Apple — U.S. prices and model comparison
                  </a>
                </li>
                <li>
                  <a href="https://www.apple.com/iphone-duo/specs/">
                    Apple — display, weight, cameras, and authentication
                    specifications
                  </a>
                </li>
                <li>
                  <a href="https://www.wired.com/review/apple-iphone-duo/">
                    WIRED — Julian Chokkattu’s review, October 21, 2026
                  </a>
                </li>
                <li>
                  <a href="https://www.androidcentral.com/phones/apple-iphone/apple-iphone-duo-review">
                    Android Central — Nirave Gondhia’s review, November 4, 2026
                  </a>
                </li>
                <li>
                  <a href="https://www.apple.com/batteries/service-and-recycling/">
                    Apple — battery service and recycling guidance
                  </a>
                </li>
              </ul>
            </footer>
          </div>
        </div>
      </article>
    </main>
  );
}
