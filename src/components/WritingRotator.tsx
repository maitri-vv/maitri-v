import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Link } from "react-router-dom";
import { ArrowRight, ArrowUpRight, Rss } from "lucide-react";
import { site, type Post } from "@/config/site";

const FOOTER_POST_LIMIT = 4;

/** Static list of real posts — every title is visible and clickable at once. */
export function WritingList({ posts }: { posts: Post[] }) {
  const shown = posts.slice(0, FOOTER_POST_LIMIT);
  const hasMore = posts.length > FOOTER_POST_LIMIT;

  return (
    <div className="w-full max-w-xl mx-auto text-left">
      <span className="flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.3em] text-[var(--soft)] font-bold">
        <Rss className="size-3" />
        From the blog
      </span>

      <div className="mt-4 divide-y divide-[var(--line)] border-t border-[var(--line)]">
        {shown.map((post) => (
          <a
            key={post.title}
            href={post.url}
            target="_blank"
            rel="noopener noreferrer"
            className="group flex items-center justify-between gap-4 py-3.5"
          >
            <span className="font-serif text-[16px] sm:text-[18px] italic text-[var(--fg)] leading-snug transition-colors group-hover:text-[var(--muted)]">
              {post.title}
            </span>
            <span className="flex shrink-0 items-center gap-2 font-mono text-[10px] uppercase tracking-widest text-[var(--soft)]">
              {post.date}
              <ArrowUpRight className="size-3.5 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </span>
          </a>
        ))}
      </div>

      {hasMore && (
        <div className="mt-4 flex justify-center">
          <Link
            to="/writing"
            className="inline-flex items-center gap-1.5 font-mono text-[11px] text-[var(--soft)] hover:text-[var(--fg)] transition-colors"
          >
            View all articles
            <ArrowRight className="size-3" />
          </Link>
        </div>
      )}
    </div>
  );
}

function QuoteRotator({ quotes }: { quotes: { text: string; author: string }[] }) {
  const [quoteIndex, setQuoteIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setQuoteIndex((prev) => (prev + 1) % quotes.length);
    }, 6000);
    return () => clearInterval(timer);
  }, [quotes.length]);

  return (
    <div className="w-full max-w-[580px] min-h-[140px] flex flex-col items-center justify-center overflow-hidden mx-auto">
      <AnimatePresence mode="wait">
        <motion.div
          key={quoteIndex}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -10 }}
          transition={{ duration: 0.5, ease: "easeInOut" }}
          className="flex flex-col items-center"
        >
          <span className="font-serif text-4xl text-[var(--soft)] leading-none">&ldquo;</span>
          <p className="font-serif mx-auto -mt-2 max-w-md text-[20px] sm:text-[22px] italic leading-snug text-[var(--fg)] text-center">
            {quotes[quoteIndex].text}
          </p>
          <p className="mt-4 font-mono text-[10px] uppercase tracking-[0.3em] text-[var(--soft)] font-bold">
            — {quotes[quoteIndex].author}
          </p>
        </motion.div>
      </AnimatePresence>
    </div>
  );
}

/**
 * Footer content band: shows the static writing list when real posts exist,
 * and falls back to the quotes rotator (fine to rotate — nobody needs to
 * click a quote) when site.writing is empty.
 */
export function WritingOrQuoteBand({
  quotes,
}: {
  quotes: { text: string; author: string }[];
}) {
  if (site.writing.length > 0) {
    return <WritingList posts={site.writing} />;
  }

  return <QuoteRotator quotes={quotes} />;
}