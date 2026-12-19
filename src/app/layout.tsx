import { Suspense } from "react";
import type { Metadata } from "next";
import { Anton, Inter_Tight, JetBrains_Mono } from "next/font/google";
import { SmoothScroll } from "@/components/smooth-scroll";
import { Symbiote } from "@/components/symbiote";
import { site } from "@/lib/data";
import "./globals.css";

const anton = Anton({
  variable: "--font-anton",
  weight: "400",
  subsets: ["latin"],
});

const interTight = Inter_Tight({
  variable: "--font-inter-tight",
  subsets: ["latin"],
});

const jetbrains = JetBrains_Mono({
  variable: "--font-jetbrains",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: `${site.name} | ${site.role}`,
  description: `${site.name} builds fast, animated, accessible websites and web apps with React and Next.js.`,
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${anton.variable} ${interTight.variable} ${jetbrains.variable} antialiased`}
    >
      <body>
        {/* reads the pathname, so it must not block the shared page shell */}
        <Suspense fallback={null}>
          <SmoothScroll />
        </Suspense>
        {children}
        {/* lives in the layout so the toggle and its state carry across every page */}
        <Symbiote />
      </body>
    </html>
  );
}
