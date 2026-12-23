"use client";

import { STATS } from "@/lib/constants";
import { useLanguage } from "@/lib/i18n/LanguageContext";
import {
  FadeIn,
  MaskedTextReveal,
  ScrubTextReveal,
  ScrollDriftHeading,
  ClipRevealBlock,
  ScrollCardReveal,
  NumberTicker,
} from "@/components/motion/EditorialMotion";

export default function About() {
  const { t } = useLanguage();

  const emphasizeWords = [
    "ICT",
    "3.56",
    "4.00",
    "HTZKKL",
    "multi-tenant",
    "asynchronous",
    "Database",
    "Engineering",
    "data",
  ];

  return (
    <section
      id="about"
      className="relative py-20 sm:py-28 bg-surface/82 backdrop-blur-[3px] border-b border-border overflow-x-clip"
    >
      <div className="max-w-[1280px] mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Narrow Left Margin Column: Chapter + Unboxed Fact Sheet */}
          <FadeIn className="lg:col-span-4 space-y-8">
            <div className="space-y-2">
              <ScrollDriftHeading direction="left" distance={16}>
                <div className="font-mono-tech text-[11px] uppercase tracking-[0.1em] text-accent">
                  {t.about.section}
                </div>
              </ScrollDriftHeading>
              <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-[-0.028em] text-foreground leading-tight">
                <MaskedTextReveal
                  lines={["Engineering notes", "& background"]}
                  stagger={0.09}
                />
              </h2>
            </div>

            <dl className="divide-y divide-border border-y border-border text-sm">
              {STATS.map((stat, idx) => {
                const numericVal = parseFloat(stat.value);
                const decimals = stat.value.includes(".") ? stat.value.split(".")[1]?.length || 0 : 0;
                return (
                  <ScrollCardReveal key={stat.labelKey} index={idx} y={10}>
                    <div className="py-3.5 px-2 -mx-2 rounded flex items-baseline justify-between gap-4 hover:bg-accent-soft transition-colors">
                      <dt className="text-muted text-xs">
                        {t.about.stats[stat.labelKey]}
                      </dt>
                      <dd className="font-mono-tech font-semibold text-foreground text-base tabular-nums">
                        {Number.isFinite(numericVal) ? (
                          <NumberTicker
                            value={numericVal}
                            suffix={stat.unit}
                            decimals={decimals}
                          />
                        ) : (
                          <>
                            {stat.value}
                            {stat.unit}
                          </>
                        )}
                      </dd>
                    </div>
                  </ScrollCardReveal>
                );
              })}
            </dl>
          </FadeIn>

          {/* Wide Right Essay Column: Word-by-word scroll-scrubbed reading */}
          <div className="lg:col-span-8 space-y-8">
            <ScrubTextReveal
              text={t.about.desc1}
              emphasizeWords={emphasizeWords}
              className="text-lg sm:text-[22px] text-foreground leading-[1.6] font-normal tracking-[-0.012em]"
            />

            {t.about.desc2 && (
              <ClipRevealBlock delay={0.06}>
                <p className="text-[15px] text-muted leading-[1.78] max-w-2xl">
                  {t.about.desc2}
                </p>
              </ClipRevealBlock>
            )}

            <ClipRevealBlock delay={0.1}>
              <blockquote className="pl-5 border-l-2 border-secondary font-serif-editorial italic text-2xl sm:text-[26px] text-foreground leading-snug max-w-2xl">
                {t.about.quote}
              </blockquote>
            </ClipRevealBlock>

            <div className="pt-6 border-t border-border space-y-3">
              <div className="flex flex-col sm:flex-row sm:items-baseline gap-1 sm:gap-3">
                <span className="font-mono-tech text-[11px] uppercase tracking-[0.08em] text-subtle">
                  {t.about.currentFocus}
                </span>
                <span className="text-xs text-muted">{t.about.focusDesc}</span>
              </div>
              <div className="flex flex-wrap gap-2">
                {t.about.focusPills.map((focus: string) => (
                  <span
                    key={focus}
                    className="font-mono-tech text-xs px-2.5 py-1 rounded bg-background-alt text-foreground"
                  >
                    {focus}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
