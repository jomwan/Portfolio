"use client";

import { useState } from "react";
import { ArrowUpRight, Loader2, MapPin, Users } from "lucide-react";
import Image from "next/image";
import { useLanguage } from "@/lib/i18n/LanguageContext";
import { LINKEDIN_PROFILE } from "@/lib/linkedin-posts";
import {
  MaskedTextReveal,
  ScrollDriftHeading,
  ScrollCardReveal,
  SpotlightSurface,
} from "@/components/motion/EditorialMotion";

export default function LinkedInSection() {
  const { t } = useLanguage();
  const [iframeLoaded, setIframeLoaded] = useState(false);

  const profile = LINKEDIN_PROFILE;

  return (
    <section
      id="activity"
      className="relative py-20 sm:py-28 bg-background/72 backdrop-blur-[2px] border-b border-border overflow-x-clip"
    >
      <div className="max-w-[1280px] mx-auto px-5 sm:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-8 border-b border-border mb-10">
          <div className="space-y-2">
            <ScrollDriftHeading direction="right" distance={18}>
              <div className="font-mono-tech text-[11px] uppercase tracking-[0.1em] text-accent">
                {t.activity.section}
              </div>
            </ScrollDriftHeading>
            <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-[-0.03em] text-foreground">
              <MaskedTextReveal lines={["Field notes & updates"]} />
            </h2>
          </div>
          <p className="text-sm text-muted max-w-md md:text-right">
            {t.activity.subtitle}
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left: Clean Profile Summary */}
          <ScrollCardReveal index={0} className="lg:col-span-5">
            <SpotlightSurface className="bg-surface border border-border rounded-lg p-6 space-y-5">
              <div className="flex items-center justify-between gap-3">
                <div className="flex items-center gap-3">
                  <div className="relative w-12 h-12 rounded-md overflow-hidden border border-border shrink-0">
                    <Image
                      src={profile.avatar}
                      alt={profile.name}
                      fill
                      sizes="48px"
                      className="object-cover"
                    />
                  </div>
                  <div>
                    <h3 className="font-display text-base font-bold text-foreground">
                      {profile.name}
                    </h3>
                    <div className="text-xs text-muted flex items-center gap-3 mt-0.5">
                      <span className="inline-flex items-center gap-1">
                        <MapPin size={11} />
                        {profile.location}
                      </span>
                      <span className="inline-flex items-center gap-1">
                        <Users size={11} />
                        {profile.connections}
                      </span>
                    </div>
                  </div>
                </div>

                <a
                  href={profile.profileUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 px-3 py-1.5 rounded-md bg-[#0a66c2] hover:bg-[#004182] text-white text-xs font-semibold transition-colors shrink-0"
                >
                  <span>Connect</span>
                  <ArrowUpRight size={12} />
                </a>
              </div>

              <p className="text-sm text-muted leading-relaxed">
                {profile.about}
              </p>

              <dl className="divide-y divide-border border-y border-border text-xs">
                <div className="py-3">
                  <dt className="font-mono-tech text-[10px] uppercase tracking-[0.08em] text-subtle">
                    Current Role
                  </dt>
                  <dd className="mt-1 font-semibold text-foreground">
                    {profile.experience.role} · {profile.experience.company}
                  </dd>
                  <dd className="text-muted mt-0.5">
                    {profile.experience.period}
                  </dd>
                </div>
                <div className="py-3">
                  <dt className="font-mono-tech text-[10px] uppercase tracking-[0.08em] text-subtle">
                    Education
                  </dt>
                  <dd className="mt-1 font-semibold text-foreground">
                    {profile.education.degree}
                  </dd>
                  <dd className="text-muted mt-0.5">
                    {profile.education.school} ({profile.education.gpa})
                  </dd>
                </div>
              </dl>

              <a
                href={profile.activityUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-accent hover:underline"
              >
                <span>View all updates on LinkedIn</span>
                <ArrowUpRight size={13} />
              </a>
            </SpotlightSurface>
          </ScrollCardReveal>

          {/* Right: Embedded LinkedIn Post */}
          <ScrollCardReveal index={1} className="lg:col-span-7">
            <SpotlightSurface className="bg-surface border border-border rounded-lg p-5">
              <div className="flex items-center justify-between gap-3 pb-3 mb-4 border-b border-border">
                <span className="font-mono-tech text-[11px] uppercase tracking-[0.08em] text-subtle">
                  Recent LinkedIn Post
                </span>
                <a
                  href={profile.profileUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-xs font-medium text-muted hover:text-foreground transition-colors"
                >
                  <span>Open</span>
                  <ArrowUpRight size={12} />
                </a>
              </div>

              <div className="relative rounded-md overflow-hidden bg-background-alt border border-border flex justify-center min-h-[560px]">
                {!iframeLoaded && (
                  <div className="absolute inset-0 flex flex-col items-center justify-center gap-2 text-muted z-10">
                    <Loader2 size={20} className="animate-spin text-accent" />
                    <span className="font-mono-tech text-xs">
                      Loading LinkedIn post…
                    </span>
                  </div>
                )}

                <iframe
                  src="https://www.linkedin.com/embed/feed/update/urn:li:ugcPost:7485921309042823168?collapsed=1"
                  height="628"
                  width="504"
                  frameBorder="0"
                  allowFullScreen
                  title="Embedded LinkedIn Post"
                  onLoad={() => setIframeLoaded(true)}
                  className="w-full max-w-[504px] bg-white"
                  style={{ minHeight: "628px" }}
                />
              </div>
            </SpotlightSurface>
          </ScrollCardReveal>
        </div>
      </div>
    </section>
  );
}
