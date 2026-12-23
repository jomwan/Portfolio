"use client";

import { useRef } from "react";
import Link from "next/link";
import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowUpRight, Award, MapPin } from "lucide-react";
import { useLanguage } from "@/lib/i18n/LanguageContext";
import type { EducationLink } from "@/lib/types";
import {
  MaskedTextReveal,
  ScrollDriftHeading,
  ScrollCardReveal,
  SpotlightSurface,
} from "@/components/motion/EditorialMotion";

const baseEducations = [
  {
    index: "01",
    badge: "3.56 GPA · 4.00 Latest Term",
    degree: "Bachelor in Information and Communication Technology",
    school: "Rangsit University International College",
    location: "Pathum Thani, Thailand",
    period: "2023 — Present",
    desc: "Pursuing a major in Information and Communication Technology (ICT) with a Cumulative GPA of 3.56 (highlighted by a perfect 4.00 GPA in the final semester). Core coursework covers Data Science, Big Data Analytics, Machine Learning, Data Structures & Algorithms, and Mobile Applications Implementation.",
    links: [
      {
        label: "GPA & Coursework PDF",
        url: "/cert/GPA%20and%20Relevant%20Coursework.pdf",
      },
    ] as EducationLink[],
  },
  {
    index: "02",
    badge: "Verified Cisco Credentials",
    degree: "Certified Data Specialist",
    school: "Cisco Networking Academy (NetAcad)",
    location: "Online E-Learning Platform",
    period: "2024 — Present",
    desc: "Successfully earned credentials including 'Data Science Essentials with Python' and 'Data Analytics Essentials', establishing a strong foundation in modern data pipelines.",
    links: [
      {
        label: "Data Science Certificate",
        url: "/cert/Data_Science_Essentials_with_Python_certificate.pdf",
      },
      {
        label: "Data Analytics Certificate",
        url: "/cert/Data_Analytics_Essentials_certificate.pdf",
      },
    ] as EducationLink[],
  },
  {
    index: "03",
    badge: "Science & Mathematics",
    degree: "High School Diploma",
    school: "La Minn Eain, Private High School",
    location: "Taunggyi, South Shan State, Myanmar",
    period: "2017 — 2019",
    desc: "Graduated with a focus on Mathematics and Science, building a robust analytical foundation.",
    links: [] as EducationLink[],
  },
];

export default function Educations() {
  const { t } = useLanguage();
  const timelineRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: timelineRef,
    offset: ["start 80%", "end 75%"],
  });
  const lineScaleY = useTransform(scrollYProgress, [0, 1], [0, 1]);

  const educationItems = baseEducations.map((base, i) => ({
    ...base,
    ...(t.educations.items[i] || {}),
    links: base.links,
  }));

  const timeline = [
    {
      key: "coop",
      period: "2026",
      tag: "Experience",
      tagAccent: true,
      title: "Software Engineering Intern",
      org: "HTZKKL (RSU Form ICTCE04 Co-op · 16 Weeks)",
      location: "Bangkok, Thailand",
      desc: "Engineered a multi-tenant school management intranet with FastAPI, Async SQLAlchemy 2.0, PostgreSQL (asyncpg), Next.js, bilingual EN/MM localization, and automated Telegram & Viber alerts.",
      internalLink: { label: "Open 16-Week Co-op Journal", href: "/internship" },
      links: [] as EducationLink[],
    },
    ...educationItems.map((edu) => ({
      key: edu.index,
      period: edu.period,
      tag: edu.badge,
      tagAccent: false,
      title: edu.degree,
      org: edu.school,
      location: edu.location,
      desc: edu.desc,
      internalLink: null as null | { label: string; href: string },
      links: edu.links,
    })),
  ];

  return (
    <section
      id="educations"
      className="relative py-20 sm:py-28 bg-surface/82 backdrop-blur-[3px] border-b border-border overflow-x-clip"
    >
      <div className="max-w-[1280px] mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Left Sticky Header */}
          <div className="lg:col-span-4 lg:sticky lg:top-20 space-y-2">
            <ScrollDriftHeading direction="left" distance={16}>
              <div className="font-mono-tech text-[11px] uppercase tracking-[0.1em] text-accent">
                {t.educations.section}
              </div>
            </ScrollDriftHeading>
            <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-[-0.03em] text-foreground leading-tight">
              <MaskedTextReveal lines={["Timeline &", "credentials"]} stagger={0.09} />
            </h2>
            <p className="text-sm text-muted leading-relaxed pt-2">
              Academic coursework, verified Cisco data certificates, and co-op engineering experience.
            </p>
          </div>

          {/* Right Vertical Drafting Timeline (line draws in on scroll) */}
          <div
            ref={timelineRef}
            className="lg:col-span-8 relative pl-6 sm:pl-10 space-y-12"
          >
            {/* Base hairline */}
            <div
              aria-hidden="true"
              className="absolute left-0 top-0 bottom-0 w-px bg-border"
            />
            {/* Scroll-linked blue drafting line */}
            <motion.div
              aria-hidden="true"
              style={{ scaleY: lineScaleY }}
              className="absolute left-0 top-0 bottom-0 w-[2px] -ml-[0.5px] bg-accent origin-top"
            />
            {timeline.map((item, idx) => (
              <ScrollCardReveal key={item.key} index={idx} y={20} className="relative">
                {/* Timeline Tick Dot (outside SpotlightSurface so overflow-hidden never clips it) */}
                <span
                  className={`absolute -left-[29px] sm:-left-[45px] top-6 w-2.5 h-2.5 rounded-full border-2 border-surface z-10 ${
                    item.tagAccent ? "bg-secondary" : "bg-accent"
                  }`}
                />
                <SpotlightSurface className="p-5 sm:p-6 rounded-lg border border-border bg-surface/90 space-y-3 transition-transform duration-200 hover:-translate-y-0.5">

                  <div className="flex flex-wrap items-center gap-x-3 gap-y-1 font-mono-tech text-[11px]">
                    <span className="font-semibold text-foreground">
                      {item.period}
                    </span>
                    <span className="text-subtle">·</span>
                    <span
                      className={
                        item.tagAccent
                          ? "text-secondary font-medium"
                          : "text-muted"
                      }
                    >
                      {item.tag}
                    </span>
                  </div>

                  <div className="space-y-1">
                    <h3 className="font-display text-xl font-bold tracking-[-0.02em] text-foreground">
                      {item.title}
                    </h3>
                    <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-muted">
                      <span className="font-medium text-foreground/85">
                        {item.org}
                      </span>
                      <span className="inline-flex items-center gap-1 text-subtle">
                        <MapPin size={11} />
                        {item.location}
                      </span>
                    </div>
                  </div>

                  <p className="text-sm text-muted leading-[1.7] max-w-2xl">
                    {item.desc}
                  </p>

                  {item.internalLink && (
                    <div className="pt-1">
                      <Link
                        href={item.internalLink.href}
                        className="inline-flex items-center gap-1.5 text-xs font-semibold text-secondary hover:underline"
                      >
                        <span>{item.internalLink.label}</span>
                        <ArrowUpRight size={13} />
                      </Link>
                    </div>
                  )}

                  {item.links.length > 0 && (
                    <div className="flex flex-wrap gap-2 pt-1">
                      {item.links.map((link) => (
                        <a
                          key={link.url}
                          href={link.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md border border-border bg-background hover:border-accent text-xs font-medium text-foreground transition-colors"
                        >
                          <Award size={12} className="text-accent" />
                          <span>{link.label}</span>
                          <ArrowUpRight size={12} className="text-muted" />
                        </a>
                      ))}
                    </div>
                  )}
                </SpotlightSurface>
              </ScrollCardReveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
