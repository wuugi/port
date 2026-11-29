"use client";

import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { PrismaHero, PullUp } from "@/components/ui/prisma-hero";
import { personInfo } from "@/lib/static-data";
import { useLang } from "@/lib/lang-context";
import { ui, tPerson } from "@/lib/i18n";
import { variantPerson, type Variant } from "@/lib/variants";

/** Label beside value, not four equal boxes: these facts differ in length and in
 *  kind, and forcing them into one shape is what made the row read uneven. */
function Fact({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-[8rem_1fr] gap-1 sm:gap-6 py-3.5 first:pt-0 last:pb-0 border-t border-[var(--rule)] first:border-t-0">
      <dt className="text-xs uppercase tracking-wide text-[var(--text-muted)] sm:pt-0.5">
        {label}
      </dt>
      <dd className="space-y-0.5 min-w-0">{children}</dd>
    </div>
  );
}

export default function AboutPanel({ variant = "default" }: { variant?: Variant }) {
  const { lang } = useLang();
  const t = ui[lang];
  const p = tPerson(variantPerson(variant), lang);
  const displayName = lang === "en" && personInfo.nameEn ? personInfo.nameEn : personInfo.name;

  return (
    <div>
      <PrismaHero
        title={displayName}
        aside={
          <>
            <PullUp delay={0.4} className="flex items-center gap-4">
              {personInfo.profileImage && (
                <Image
                  src={personInfo.profileImage}
                  alt={personInfo.name}
                  width={64}
                  height={64}
                  priority
                  className="w-14 h-14 sm:w-16 sm:h-16 rounded-full object-cover object-top flex-shrink-0"
                />
              )}
              <p className="text-ink text-base sm:text-lg font-medium text-balance">{p.title}</p>
            </PullUp>
            <PullUp delay={0.5} className="space-y-3 text-xs sm:text-sm md:text-base text-ink/80 leading-[1.5] text-pretty">
              {p.intro.split("\n\n").map((para) => (
                <p key={para.slice(0, 24)}>{para}</p>
              ))}
            </PullUp>
            <PullUp delay={0.7}>
              <a
                href="#contact"
                className="group inline-flex items-center gap-2 rounded-full bg-ink py-1 pl-5 pr-1 text-sm font-medium text-paper transition-all hover:gap-3 sm:text-base"
              >
                {t.contactHeading}
                <span className="flex h-9 w-9 items-center justify-center rounded-full bg-paper transition-transform group-hover:scale-110 sm:h-10 sm:w-10">
                  <ArrowRight className="h-4 w-4 text-ink" aria-hidden="true" />
                </span>
              </a>
            </PullUp>
          </>
        }
      />

      <div className="max-w-6xl mx-auto w-full px-4 sm:px-6">
      {/* 자격증 and 어학 are separate facts and now say so, instead of sharing one
          merged label above three flat lines. */}
      <section className="border-t border-[var(--border)] pt-2 mt-10">
        <dl>
          <Fact label={t.name}>
            <p className="text-[var(--text)] text-sm font-medium">{displayName}</p>
          </Fact>

          <Fact label={t.email}>
            <a
              href={`mailto:${personInfo.email}`}
              className="text-[var(--text)] text-sm font-medium hover:text-[var(--accent)] transition-colors break-all"
            >
              {personInfo.email}
            </a>
          </Fact>

          <Fact label={t.phone}>
            <a
              href={`tel:${personInfo.phone}`}
              className="text-[var(--text)] text-sm font-medium tabular-nums hover:text-[var(--accent)] transition-colors"
            >
              {personInfo.phone}
            </a>
          </Fact>

          <Fact label={t.education}>
            <p className="text-[var(--text)] text-sm font-medium">{p.education}</p>
            <p className="text-[var(--text-muted)] text-xs tabular-nums">
              {personInfo.educationPeriod}
            </p>
          </Fact>

          <Fact label={t.certifications}>
            {p.certifications.map((item) => (
              <p key={item} className="text-[var(--text)] text-sm">{item}</p>
            ))}
          </Fact>

          <Fact label={t.languages}>
            {p.languages.map((item) => (
              <p key={item} className="text-[var(--text)] text-sm">{item}</p>
            ))}
          </Fact>
        </dl>
      </section>
      </div>
    </div>
  );
}
