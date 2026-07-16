"use client";

import { AnimatePresence, LayoutGroup, motion } from "framer-motion";
import type { Article } from "@/data/articles";
import { ArticleCard } from "./ArticleCard";

type MasonryGridProps = {
  articles: Article[];
};

export function MasonryGrid({ articles }: MasonryGridProps) {
  return (
    <LayoutGroup>
      <motion.div layout className="masonry-grid" transition={{ layout: { duration: 0.35 } }}>
        <AnimatePresence mode="popLayout">
          {articles.map((article) => (
            <div key={article.id} className="masonry-grid__item">
              <ArticleCard article={article} />
            </div>
          ))}
        </AnimatePresence>
      </motion.div>
    </LayoutGroup>
  );
}
