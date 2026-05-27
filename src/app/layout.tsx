import type { Metadata, Viewport } from "next";
import "./globals.css";
import { LenisProvider } from "@/components/layout/lenis-provider";
import { Cursor } from "@/components/layout/cursor";
import { ScrollProgress } from "@/components/layout/scroll-progress";
import { Nav } from "@/components/layout/nav";
import { Footer } from "@/components/layout/footer";
import { BootLoader } from "@/components/effects/boot-loader";

export const metadata: Metadata = {
  title: "Deepak P · AI/ML Engineer",
  description:
    "Deepak P — AI/ML Engineer building intelligent systems, LLM architectures, and RAG infrastructure. Bengaluru.",
  keywords: [
    "Deepak P",
    "AI Engineer",
    "ML Engineer",
    "LLM",
    "RAG",
    "FastAPI",
    "Portfolio",
    "Bengaluru",
  ],
  openGraph: {
    title: "Deepak P · AI/ML Engineer",
    description:
      "Building intelligent systems for the future. LLM · RAG · AI infrastructure.",
    type: "website",
  },
  metadataBase: new URL("https://deepak.dev"),
};

export const viewport: Viewport = {
  themeColor: "#04060B",
  width: "device-width",
  initialScale: 1,
  maximumScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className="dark">
      <body className="bg-void text-white/90 antialiased">
        <BootLoader />
        <LenisProvider>
          <Cursor />
          <ScrollProgress />
          <Nav />
          <main className="relative">{children}</main>
          <Footer />
        </LenisProvider>
      </body>
    </html>
  );
}
