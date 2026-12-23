"use client";

import { useEffect, useRef } from "react";
import HL from "./kernel";
import mount from "./desk";

const RADIUS = 2.2; // key widths
/** viewBox points the unseen pointer visits until a real one arrives. */
const TOUR: ([number, number] | null)[] = [[112, 152], [160, 182], [290, 195], null];

/** Decorative hero drawing: a laptop whose keys sink and a tray of files that riffle. */
export function HeroFigure({ className = "" }: { className?: string }) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const stage = ref.current;
    if (!stage) return;
    HL.inject(document);
    const svg = HL.mk("svg", { viewBox: "0 0 400 320" }, stage);
    const figure = mount({ stage, svg, read: { textContent: "" } }, RADIUS);
    const lap = matchMedia("(prefers-reduced-motion: reduce)").matches ? null : HL.tour(stage, TOUR);
    return () => {
      lap?.stop();
      figure.destroy();
      svg.remove();
    };
  }, []);

  return <div ref={ref} data-hairline="desk" aria-hidden="true" className={`hero-figure ${className}`} />;
}
