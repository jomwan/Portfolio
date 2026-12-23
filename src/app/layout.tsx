import type { Metadata } from "next";
import {
  Bricolage_Grotesque,
  DM_Sans,
  Newsreader,
  DM_Mono,
} from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/components/ThemeProvider";
import { LanguageProvider } from "@/lib/i18n/LanguageContext";
import { AppProvider } from "@/context/AppContext";
import { SmoothScrollProvider } from "@/components/motion/SmoothScrollProvider";
import { CommandPalette } from "@/components/CommandPalette";

const bricolageGrotesque = Bricolage_Grotesque({
  subsets: ["latin"],
  weight: ["500", "600", "700", "800"],
  variable: "--font-bricolage",
});

const dmSans = DM_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-dm-sans",
});

const newsreader = Newsreader({
  subsets: ["latin"],
  weight: ["400", "500"],
  style: ["normal", "italic"],
  variable: "--font-newsreader",
});

const dmMono = DM_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-dm-mono",
});

export const metadata: Metadata = {
  title: "Sai Swam Wan Hline (Jom) — Data & Software Engineer",
  description:
    "Portfolio of Sai Swam Wan Hline (Jom) — ICT student at Rangsit University and Software Engineering Intern specializing in data engineering, databases, and intelligent systems.",
  keywords: [
    "portfolio",
    "data engineer",
    "data analyst",
    "database design",
    "ICT student",
    "React",
    "Next.js",
    "Sai Swam Wan Hline",
    "Jom",
  ],
  authors: [{ name: "Sai Swam Wan Hline" }],
  openGraph: {
    type: "website",
    title: "Sai Swam Wan Hline (Jom) — Portfolio",
    description:
      "Relational databases, data engineering pipelines, and simulation algorithms — built by Jom.",
    siteName: "Jom Portfolio",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: "Sai Swam Wan Hline (Jom)",
    description:
      "Relational databases, data engineering pipelines, and simulation algorithms — built by Jom.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${bricolageGrotesque.variable} ${dmSans.variable} ${newsreader.variable} ${dmMono.variable} antialiased`}
      >
        <ThemeProvider
          attribute="class"
          defaultTheme="light"
          enableSystem={false}
          enableColorScheme={false}
          disableTransitionOnChange
        >
          <AppProvider>
            <LanguageProvider>
              <SmoothScrollProvider>
                {children}
                <CommandPalette />
              </SmoothScrollProvider>
            </LanguageProvider>
          </AppProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
