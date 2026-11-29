"use client";

import { motion } from "framer-motion";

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
      {/* Mobile: media stacked above the copy. lg+: media is the full-card background and the
          copy sits at the bottom; the card grows instead of clipping on short screens. */}
      <div className="hero-ground relative flex flex-1 flex-col overflow-hidden rounded-2xl md:rounded-[2rem] lg:justify-end lg:pt-16">
        {/* hero-media: per-theme GIF, set in globals.css. */}
        <div className="hero-media relative min-h-[40svh] flex-1 lg:absolute lg:inset-0">
          <div className="noise-overlay pointer-events-none absolute inset-0 opacity-[0.7] mix-blend-overlay" />
        </div>
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-paper/30 via-transparent to-paper/60" />
        {/* lg+: the copy sits over the media, so fade the right side to keep it readable. */}
        <div className="hero-scrim pointer-events-none absolute inset-0 hidden lg:block" />

        <div className="relative px-4 pb-2 sm:px-6 md:px-10">
          <div className="grid grid-cols-12 items-end gap-4">
            {/* The name is kept as a hidden h1 so the page still has its heading. */}
            <h1 className="sr-only">{title}</h1>
            <div className="col-span-12 flex flex-col gap-5 pb-6 lg:col-span-4 lg:col-start-9 lg:pb-10">{aside}</div>
          </div>
        </div>
      </div>
    </section>
  );
};

export { PrismaHero };
