"use client";

import React from "react";
import { useLanguage } from "@/lib/i18n/LanguageContext";

export function LanguageToggle() {
  const { language, setLanguage } = useLanguage();

  return (
    <button
      type="button"
      onClick={() => setLanguage(language === "en" ? "th" : "en")}
      className="h-8 px-2.5 rounded-full border border-border hover:border-border-strong bg-surface font-mono-tech text-[11px] font-medium text-muted hover:text-foreground transition-colors cursor-pointer"
      aria-label="Toggle language"
    >
      {language.toUpperCase()}
    </button>
  );
}
