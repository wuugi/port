import type { PersonInfo, Project } from "./types";
import { personInfo } from "./static-data";
import { projects } from "./projects";

/**
 * Role-targeted versions of the same site. Career, figures and every project
 * field stay shared with the default page; a variant only swaps the title and
 * intro and reorders the projects.
 */
export type Variant = "default" | "axm";

interface VariantConfig {
  title?: { ko: string; en: string };
  intro?: { ko: string; en: string };
  /** Ids listed here render first, in this order; the rest keep file order. */
  projectOrder?: string[];
  /** Tags appended on this variant only; the default page keeps Notion's categories. */
  extraTags?: Record<string, { ko: string[]; en: string[] }>;
}

const configs: Record<Variant, VariantConfig> = {
  default: {},
  axm: {
    title: {
      ko: "AI 자동화 시스템을 설계, 운영하는 AX Manager",
      en: "AX Manager Designing and Running AI Automation Systems",
    },
    intro: {
      ko:
        "조직이 갖고 있는 문제점과 니즈를 구조화·분석하고, AI를 활용해 해결할 수 있는 시스템을 설계해 직접 구현하는 AX Manager입니다.\n\n" +
        "사람이 반복하던 데이터 모니터링 업무를 에이전트와 자동화 도구로 옮기고, 그 결과가 실제로 맞는지 데이터로 검증해 왔습니다. 고정된 워크플로우에서 벗어나 스스로 트러블슈팅하며 개선하는 에이전트도 만들었습니다.\n\n" +
        "AI가 처리할 부분과 사람이 집중해야 할 부분을 나눠, 문제를 해결하면서도 운영이 안정적으로 유지되도록 합니다.",
      en:
        "An AX Manager who structures and analyses the problems and needs an organisation has, then designs and personally builds AI systems that solve them.\n\n" +
        "I have moved repetitive data-monitoring work from people to agents and automation tools, and checked with data that the results actually hold. I have also built agents that go beyond fixed workflows, troubleshooting and improving on their own.\n\n" +
        "I separate what AI should handle from what people need to focus on, so problems get solved and operations stay stable.",
    },
    projectOrder: ["proj-flex-5", "proj-flex-4", "proj-flex-3", "proj-flex-1", "proj-flex-2"],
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
