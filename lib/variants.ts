import type { PersonInfo, Project } from "./types";
import { personInfo } from "./static-data";
import { projects } from "./projects";

/**
 * Role-targeted versions of the same site. Career, figures and every project
 * field stay shared with the default page; a variant only swaps the title and
 * intro and reorders the projects.
 *
 * Since 2026-12-10 there is one page (GTM Engineer). /axm redirects
 * to / (next.config.mjs) and its project order and tags became the default.
 * Add a variant here again only if a role needs its own title and intro.
 */
export type Variant = "default";

interface VariantConfig {
  title?: { ko: string; en: string };
  intro?: { ko: string; en: string };
  /** Ids listed here render first, in this order; the rest keep file order. */
  projectOrder?: string[];
  /** Tags appended on this variant only; the default page keeps Notion's categories. */
  extraTags?: Record<string, { ko: string[]; en: string[] }>;
}

const configs: Record<Variant, VariantConfig> = {
  default: {
    projectOrder: ["proj-jarvis-4", "proj-flex-5", "proj-personal-3", "proj-flex-1", "proj-flex-4", "proj-flex-3", "proj-flex-2"],
    extraTags: {
      "proj-flex-4": { ko: ["AI 에이전트"], en: ["AI Agent"] },
      "proj-flex-3": { ko: ["자동화"], en: ["Automation"] },
    },
  },
};

export function variantPerson(variant: Variant): PersonInfo {
  const { title, intro } = configs[variant];
  const ko = { ...(title && { title: title.ko }), ...(intro && { intro: intro.ko }) };
  const en = { ...(title && { title: title.en }), ...(intro && { intro: intro.en }) };
  return { ...personInfo, ...ko, en: personInfo.en && { ...personInfo.en, ...en } };
}

export function variantProjects(variant: Variant): Project[] {
  const { projectOrder = [], extraTags = {} } = configs[variant];
  const rank = (id: string) => {
    const i = projectOrder.indexOf(id);
    return i === -1 ? projectOrder.length : i;
  };
  const tagged = projects.map((p) => {
    const extra = extraTags[p.id];
    if (!extra) return p;
    return {
      ...p,
      tags: [...p.tags, ...extra.ko],
      en: p.en && { ...p.en, tags: [...(p.en.tags ?? p.tags), ...extra.en] },
    };
  });
  // Array.prototype.sort is stable, so unlisted projects keep file order.
  return tagged.sort((a, b) => rank(a.id) - rank(b.id));
}
