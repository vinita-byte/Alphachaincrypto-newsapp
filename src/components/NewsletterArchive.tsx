"use client";

import { useMemo, useState } from "react";
import { motion } from "framer-motion";
import { articles, type Category } from "@/data/articles";
import { CategoryFilter } from "./CategoryFilter";
import { MasonryGrid } from "./MasonryGrid";
import { ReadingProgress } from "./ReadingProgress";

type FilterValue = "All" | Category;

export function NewsletterArchive() {
  const [active, setActive] = useState<FilterValue>("All");

  const filtered = useMemo(() => {
    if (active === "All") return articles;
    return articles.filter((article) => article.category === active);
  }, [active]);

  return (
    <div className="archive">
      <ReadingProgress />

      <div className="archive__main">
        <header className="archive__hero">
          <motion.p
            className="archive__brand"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          >
            AlphaChain
          </motion.p>
          <motion.h1
            className="archive__headline"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.06, ease: [0.22, 1, 0.36, 1] }}
          >
            Newsletter archive
          </motion.h1>
          <motion.p
            className="archive__lede"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
          >
            Dispatch notes on crypto rails, applied AI, and growth craft—sorted for
            deep reading.
          </motion.p>
        </header>

        <section className="archive__controls" aria-label="Archive filters">
          <CategoryFilter active={active} onChange={setActive} />
          <p className="archive__count">
            {filtered.length} {filtered.length === 1 ? "issue" : "issues"}
          </p>
        </section>

        <section className="archive__grid-section" aria-label="Filtered issues">
          <MasonryGrid articles={filtered} />
        </section>

        <footer className="archive__footer">
          <p>AlphaChain Dispatch · Curated weekly</p>
        </footer>
      </div>
    </div>
  );
}
