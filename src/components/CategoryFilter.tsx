"use client";

import { motion } from "framer-motion";
import { categories, type Category } from "@/data/articles";

type FilterValue = "All" | Category;

type CategoryFilterProps = {
  active: FilterValue;
  onChange: (value: FilterValue) => void;
};

export function CategoryFilter({ active, onChange }: CategoryFilterProps) {
  return (
    <div className="category-filter" role="tablist" aria-label="Filter by category">
      {categories.map((category) => {
        const isActive = active === category;

        return (
          <button
            key={category}
            type="button"
            role="tab"
            aria-selected={isActive}
            className={`category-filter__btn${isActive ? " is-active" : ""}`}
            onClick={() => onChange(category)}
          >
            {isActive && (
              <motion.span
                layoutId="category-pill"
                className="category-filter__pill"
                transition={{ type: "spring", stiffness: 380, damping: 32 }}
              />
            )}
            <span className="category-filter__label">{category}</span>
          </button>
        );
      })}
    </div>
  );
}
