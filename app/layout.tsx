import "./globals.css";
import type { Metadata } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import Providers from "@/components/Providers";
import HeaderPill from "@/components/HeaderPill";
import TopControls from "@/components/TopControls";
import Footer from "@/components/Footer";
import SkipLink from "@/components/SkipLink";
import { SITE_URL } from "@/lib/site";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains-mono",
  display: "swap",
});

const title = "Jan Bojko Portfolio";
const description =
  "Portfolio of Jan Bojko, cloud-native full-stack developer based in Ostrava, Czechia. Building distributed systems in Go, Kubernetes and Next.js.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title,
  description,
  alternates: { canonical: "/" },
  openGraph: { type: "website", siteName: "Jan Bojko", title, description },
  twitter: { card: "summary_large_image" },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${inter.variable} ${jetbrainsMono.variable}`}
    >
      <body>
        <Providers>
          <header>
            <SkipLink />
            <HeaderPill />
            <TopControls />
          </header>
          <div style={{ paddingTop: 32 }}>
            {children}
            <Footer />
          </div>
        </Providers>
      </body>
    </html>
  );
}
