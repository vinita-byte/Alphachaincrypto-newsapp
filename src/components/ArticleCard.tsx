"use client";

import { motion } from "framer-motion";
import type { Article } from "@/data/articles";

type ArticleCardProps = {
  article: Article;
};

export function ArticleCard({ article }: ArticleCardProps) {
  return (
    <motion.article
      layout
      layoutId={`article-${article.id}`}
      className={`article-card article-card--${article.span}`}
      initial={{ opacity: 0, y: 18 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.96 }}
      transition={{
        layout: { type: "spring", stiffness: 280, damping: 28 },
        opacity: { duration: 0.22 },
      }}
      whileHover="hover"
    >
      <div className="article-card__media">
        <motion.div
          className="article-card__image"
          style={{
            background: `linear-gradient(145deg, ${article.imageTone} 0%, ${article.imageAccent} 100%)`,
          }}
          variants={{
            hover: { scale: 1.06 },
          }}
          transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className="article-card__pattern" aria-hidden="true" />
          <span className="article-card__category">{article.category}</span>
        </motion.div>
      </div>

      <div className="article-card__body">
        <div className="article-card__meta">
          <time dateTime={article.date}>{article.date}</time>
          <span aria-hidden="true">·</span>
          <span>{article.readTime}</span>
        </div>
        <h2 className="article-card__title">{article.title}</h2>
        <p className="article-card__excerpt">{article.excerpt}</p>
      </div>
    </motion.article>
  );
}
