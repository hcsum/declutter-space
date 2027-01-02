import Link from "next/link";
import Image from "next/image";
import type { Metadata } from "next";
import { ArrowRightIcon } from "@heroicons/react/24/outline";
import { posts } from "@/lib/posts";

export const metadata: Metadata = {
  title: "Posts — The Journal | DeclutterYourHome",
  description:
    "Ideas, practical guides, and fresh perspectives on home, habits, technology, and everyday life.",
  alternates: { canonical: "/posts" },
  openGraph: {
    title: "Posts — The Journal",
    description:
      "Ideas, practical guides, and fresh perspectives on home, habits, technology, and everyday life.",
    url: "/posts",
    type: "website",
  },
};

export default function PostsPage() {
  return (
    <main className="mx-auto max-w-6xl px-5 pb-20 pt-28 text-on-surface dark:text-gray-100 sm:px-8 md:pb-28 md:pt-36">
      <header className="grid gap-6 border-b border-outline-variant/60 pb-12 dark:border-gray-700 md:grid-cols-[1.3fr_1fr] md:items-end md:pb-16">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-primary dark:text-emerald-300">
            The DeclutterYourHome journal
          </p>
          <h1 className="mt-5 text-5xl font-semibold tracking-[-0.05em] sm:text-6xl md:text-7xl">
            The journal.
          </h1>
        </div>
        <p className="max-w-md text-lg leading-8 text-on-surface-variant dark:text-gray-400 md:pb-1">
          Ideas worth exploring. Practical guides and fresh perspectives on
          home, habits, technology, and everyday life.
        </p>
      </header>

      <section aria-labelledby="latest-posts" className="py-10 md:py-14">
        <h2
          id="latest-posts"
          className="mb-6 text-xs font-semibold uppercase tracking-[0.18em] text-on-surface-variant dark:text-gray-400"
        >
          Latest stories
        </h2>
        {posts.map((post) => (
          <article key={post.slug}>
            <Link
              href={`/posts/${post.slug}`}
              className="group grid gap-8 rounded-2xl bg-surface-container-low px-6 py-8 transition-colors hover:bg-surface-container focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary dark:bg-gray-800/60 dark:hover:bg-gray-800 sm:px-10 sm:py-12 md:grid-cols-[0.7fr_1.3fr] md:gap-14"
            >
              <div className="flex flex-col justify-between gap-8 border-b border-outline-variant/60 pb-6 dark:border-gray-700 md:border-b-0 md:border-r md:pb-0 md:pr-10">
                <p className="text-xs font-semibold uppercase tracking-[0.16em] text-primary dark:text-emerald-300">
                  {post.category}
                </p>
                {post.image && (
                  <div className="overflow-hidden rounded-xl bg-white p-3">
                    <Image
                      src={post.image.src}
                      alt={post.image.alt}
                      width={post.image.width}
                      height={post.image.height}
                      sizes="(min-width: 768px) 320px, 100vw"
                      className="h-auto w-full transition-transform duration-300 motion-safe:group-hover:scale-[1.03]"
                    />
                  </div>
                )}
                <p className="text-sm text-on-surface-variant dark:text-gray-400">
                  <time dateTime={post.publishedAt}>{post.dateLabel}</time>
                  <span className="mx-2" aria-hidden="true">
                    ·
                  </span>
                  {post.readingTime}
                </p>
              </div>
              <div className="flex flex-col items-start">
                <h3 className="max-w-lg text-3xl font-semibold leading-tight tracking-[-0.04em] sm:text-4xl md:text-5xl">
                  {post.title}
                </h3>
                <p className="mt-5 max-w-lg text-base leading-8 text-on-surface-variant dark:text-gray-400 sm:text-lg">
                  {post.excerpt}
                </p>
                <span className="mt-8 inline-flex min-h-11 items-center gap-3 text-sm font-semibold text-primary dark:text-emerald-300">
                  Read the story
                  <ArrowRightIcon
                    aria-hidden="true"
                    className="h-4 w-4 transition-transform motion-safe:group-hover:translate-x-1"
                  />
                </span>
              </div>
            </Link>
          </article>
        ))}
      </section>
    </main>
  );
}
