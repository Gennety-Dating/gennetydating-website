import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Gennety — Investor deck",
  description: "Gennety is a personal AI matchmaker: zero swiping, zero chats, real dates. Pre-seed, raising $820K.",
  robots: { index: false, follow: false, nocache: true },
  openGraph: {
    title: "Gennety — Investor deck",
    description: "Zero swiping. Zero chats. Real dates. Pre-seed, raising $820K.",
    url: "https://www.gennety.com/deck",
    siteName: "Gennety",
    images: [{ url: "/deck/slides/slide-01.webp", width: 2400, height: 1350, alt: "Gennety deck cover" }],
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Gennety — Investor deck",
    description: "Zero swiping. Zero chats. Real dates.",
    images: ["/deck/slides/slide-01.webp"],
  },
};

export default function DeckLayout({ children }: { children: React.ReactNode }) {
  return children;
}
