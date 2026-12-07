import type { Metadata } from "next";
import { profile } from "@/content/profile";

export const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, "") ||
  "https://piyushwani.vercel.app";

export const defaultMetadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: `${profile.displayName} — ${profile.descriptor}`,
    template: `%s | ${profile.displayName}`,
  },
  description: profile.shortBio,
  keywords: [
    "Piyush Wani",
    "Piyush Rajendrakumar Wani",
    "Pharmaceutical Sciences",
    "B.Pharm",
    "MGM University",
    "Pharmaceutical Research",
    "Quality Assurance",
    "Healthcare Innovation",
  ],
  authors: [{ name: profile.fullName }],
  creator: profile.fullName,
  openGraph: {
    type: "website",
    locale: "en_US",
    url: SITE_URL,
    siteName: profile.displayName,
    title: `${profile.displayName} — ${profile.descriptor}`,
    description: profile.shortBio,
  },
  twitter: {
    card: "summary_large_image",
    title: `${profile.displayName} — ${profile.descriptor}`,
    description: profile.shortBio,
  },
  robots: {
    index: true,
    follow: true,
  },
};
