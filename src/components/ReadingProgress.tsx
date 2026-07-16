"use client";

import { useEffect, useState } from "react";
import {
  motion,
  useScroll,
  useSpring,
  useTransform,
  type MotionValue,
} from "framer-motion";

function useIsCompact(breakpoint = 720) {
  const [compact, setCompact] = useState(false);

  useEffect(() => {
    const media = window.matchMedia(`(max-width: ${breakpoint}px)`);
    const update = () => setCompact(media.matches);
    update();
    media.addEventListener("change", update);
    return () => media.removeEventListener("change", update);
  }, [breakpoint]);

  return compact;
}

function ProgressPercent({ progress }: { progress: MotionValue<number> }) {
  const [pct, setPct] = useState(0);

  useEffect(() => {
    return progress.on("change", (value) => {
      setPct(Math.round(value * 100));
    });
  }, [progress]);

  return <>{pct}%</>;
}

export function ReadingProgress() {
  const compact = useIsCompact();
  const { scrollYProgress } = useScroll();
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 28,
    restDelta: 0.001,
  });

  const scaleY = useTransform(smoothProgress, [0, 1], [0, 1]);
  const scaleX = useTransform(smoothProgress, [0, 1], [0, 1]);

  return (
    <aside className="reading-progress" aria-label="Reading progress">
      <div className="reading-progress__track">
        <motion.div
          className="reading-progress__fill"
          style={
            compact
              ? { scaleX, transformOrigin: "left center" }
              : { scaleY, transformOrigin: "top center" }
          }
        />
      </div>
      <div className="reading-progress__meta">
        <span className="reading-progress__label">Scroll</span>
        <span className="reading-progress__value">
          <ProgressPercent progress={scrollYProgress} />
        </span>
      </div>
    </aside>
  );
}
