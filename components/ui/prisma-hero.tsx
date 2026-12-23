"use client";

import { motion } from "framer-motion";
import { HeroFigure } from "@/components/hairline/HeroFigure";

const EASE = [0.16, 1, 0.3, 1] as const;

/** Delayed pull-up for the hero's side column, matching the reference timing. */
export const PullUp = ({ delay, children, className = "" }: { delay: number; children: React.ReactNode; className?: string }) => (
  <motion.div
    initial={{ y: 20, opacity: 0 }}
    animate={{ y: 0, opacity: 1 }}
    transition={{ duration: 0.8, delay, ease: EASE }}
    className={className}
  >
    {children}
  </motion.div>
);

/* ---------------- Hero ---------------- */
interface PrismaHeroProps {
  title: string;
  /** Right-hand column: lead copy and the call to action. */
  aside: React.ReactNode;
}

const PrismaHero = ({ title, aside }: PrismaHeroProps) => {
  return (
    <section className="flex min-h-[100svh] w-full p-2 sm:p-3">
      {/* Mobile: figure stacked above the copy. lg+: figure fills the left two thirds, copy sits
          bottom right; the card grows instead of clipping on short screens. */}
      <div className="hero-ground relative flex flex-1 flex-col overflow-hidden rounded-2xl md:rounded-[2rem] lg:justify-end lg:pt-16">
        <div className="flex min-h-[40svh] flex-1 items-center justify-center lg:absolute lg:inset-y-0 lg:left-0 lg:w-2/3">
          <HeroFigure className="w-full max-w-4xl" />
        </div>

        {/* The wrapper spans the card, so it lets the pointer through to the figure. */}
        <div className="pointer-events-none relative px-4 pb-2 sm:px-6 md:px-10">
          <div className="grid grid-cols-12 items-end gap-4">
            {/* The name is kept as a hidden h1 so the page still has its heading. */}
            <h1 className="sr-only">{title}</h1>
            <div className="pointer-events-auto col-span-12 flex flex-col gap-5 pb-6 lg:col-span-4 lg:col-start-9 lg:pb-10">{aside}</div>
          </div>
        </div>
      </div>
    </section>
  );
};

export { PrismaHero };
