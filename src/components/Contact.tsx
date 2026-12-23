"use client";

import { useState } from "react";
import { ArrowUpRight, Check, Copy, Mail } from "lucide-react";
import Link from "next/link";
import { useLanguage } from "@/lib/i18n/LanguageContext";
import { SOCIAL_LINKS_FULL, PERSONAL } from "@/lib/constants";
import {
  MaskedTextReveal,
  ScrollDriftHeading,
  ClipRevealBlock,
} from "@/components/motion/EditorialMotion";

export default function Contact() {
  const { t } = useLanguage();
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    navigator.clipboard?.writeText(PERSONAL.email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <footer
      id="contact"
      className="relative bg-[#14171A] text-[#F1F3F5] pt-20 sm:pt-24 pb-12 overflow-x-clip"
    >
      <div className="max-w-[1280px] mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-end pb-14 border-b border-white/12">
          <div className="lg:col-span-8 space-y-4">
            <ScrollDriftHeading direction="left" distance={16}>
              <div className="font-mono-tech text-[11px] uppercase tracking-[0.1em] text-[#60A5FA]">
                {t.contact.section}
              </div>
            </ScrollDriftHeading>

            <h2 className="font-display text-3xl sm:text-5xl font-bold tracking-[-0.03em] leading-[1.06] text-white">
              <MaskedTextReveal
                lines={["Open to data & software", "engineering roles."]}
                stagger={0.09}
              />
            </h2>

            <ClipRevealBlock delay={0.12}>
              <p className="text-white/65 text-sm sm:text-base leading-[1.7] max-w-xl">
                {t.contact.subtitle}
              </p>
            </ClipRevealBlock>
          </div>

          <div className="lg:col-span-4 flex flex-col gap-2.5">
            <a
              href={`mailto:${PERSONAL.email}`}
              className="inline-flex items-center justify-between gap-3 px-5 py-3.5 rounded-md bg-[#2563EB] hover:bg-[#1D4ED8] text-white text-sm font-semibold transition-colors"
            >
              <span className="flex items-center gap-2">
                <Mail size={15} />
                <span>{t.contact.button}</span>
              </span>
              <ArrowUpRight size={15} />
            </a>

            <button
              type="button"
              onClick={handleCopy}
              className="inline-flex items-center justify-between gap-3 px-4 py-3 rounded-md bg-white/6 hover:bg-white/10 border border-white/12 font-mono-tech text-xs text-white/85 transition-colors cursor-pointer"
            >
              <span className="truncate">{PERSONAL.email}</span>
              {copied ? (
                <span className="inline-flex items-center gap-1 text-[#60A5FA] shrink-0">
                  <Check size={13} />
                  Copied
                </span>
              ) : (
                <Copy size={13} className="text-white/55 shrink-0" />
              )}
            </button>
          </div>
        </div>

        {/* Clean Directory */}
        <div className="py-10 grid grid-cols-2 sm:grid-cols-4 gap-8 border-b border-white/10 text-xs">
          <div className="col-span-2 sm:col-span-1 space-y-2">
            <div className="font-display font-bold text-base text-white">
              {PERSONAL.name}
            </div>
            <p className="text-white/55 leading-relaxed max-w-[220px]">
              Data engineering, relational databases, and interactive software — Bangkok, Thailand.
            </p>
          </div>

          <div className="space-y-2.5">
            <div className="font-mono-tech text-[10px] uppercase tracking-[0.1em] text-white/45">
              Index
            </div>
            <ul className="space-y-2 text-white/75">
              <li>
                <a href="#desk" className="hover:text-white transition-colors">
                  Interactive Desk
                </a>
              </li>
              <li>
                <a href="#projects" className="hover:text-white transition-colors">
                  Case-Study Ledger
                </a>
              </li>
              <li>
                <a href="#about" className="hover:text-white transition-colors">
                  Engineering Notes
                </a>
              </li>
              <li>
                <a href="#skills" className="hover:text-white transition-colors">
                  Stack &amp; Proof
                </a>
              </li>
            </ul>
          </div>

          <div className="space-y-2.5">
            <div className="font-mono-tech text-[10px] uppercase tracking-[0.1em] text-white/45">
              Direct Links
            </div>
            <ul className="space-y-2 text-white/75">
              <li>
                <Link href="/internship" className="hover:text-white transition-colors">
                  RSU Co-op Journal
                </Link>
              </li>
              <li>
                <Link href="/projects/intranet" className="hover:text-white transition-colors">
                  School Intranet ERP
                </Link>
              </li>
              <li>
                <Link href="/projects/hdfs/demo" className="hover:text-white transition-colors">
                  HDFS Simulator
                </Link>
              </li>
              <li>
                <Link href="/projects/auravision/demo" className="hover:text-white transition-colors">
                  AuraVision Sandbox
                </Link>
              </li>
            </ul>
          </div>

          <div className="space-y-2.5">
            <div className="font-mono-tech text-[10px] uppercase tracking-[0.1em] text-white/45">
              Elsewhere
            </div>
            <ul className="space-y-2 text-white/75">
              {SOCIAL_LINKS_FULL.map((item) => (
                <li key={item.label}>
                  <a
                    href={item.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 hover:text-white transition-colors"
                  >
                    <item.icon size={13} />
                    <span>{item.label}</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-3 font-mono-tech text-[11px] text-white/45">
          <span>
            © {new Date().getFullYear()} {PERSONAL.name} ({PERSONAL.nickname})
          </span>
          <span>{t.contact.footer}</span>
        </div>
      </div>
    </footer>
  );
}
