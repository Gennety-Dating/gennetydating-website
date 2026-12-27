import type { Viewport } from "next";
import { Geologica } from "next/font/google";

const geologica = Geologica({
  variable: "--font-geologica",
  subsets: ["latin"],
  display: "swap",
});

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  colorScheme: "light",
  themeColor: "#FBF8F7",
};

export default function DeckStatsLayout({ children }: { children: React.ReactNode }) {
  return <div className={geologica.variable}>{children}</div>;
}
