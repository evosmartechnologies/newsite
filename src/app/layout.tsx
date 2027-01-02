import type { Metadata } from "next";
import SiteHeader from "@/components/evo/site-header";
import SiteFooter from "@/components/evo/site-footer";
import MotionObserver from "@/components/evo/motion";
import "./globals.css";
import "./evo.css";
import "./marketing-services.css";
import "./whatsapp-widget.css";
import WhatsAppWidget from "@/components/evo/whatsapp-widget";

const description = "Evo Smart Technologies helps businesses build their brand, website and audience through digital strategy, content, marketing, creator partnerships and production.";

export const metadata: Metadata = {
  metadataBase: new URL("https://www.evosmartech.com/"),
  title: {
    default: "Evo Smart Technologies | Digital, Creative & Marketing Services",
    template: "%s | Evo Smart Technologies",
  },
  description,
  openGraph: {
    type: "website",
    locale: "en_US",
    siteName: "Evo Smart Technologies",
    title: "Evo Smart Technologies | Digital, Creative & Marketing Services",
    description,
    images: [{
      url: "/og/home-v2.png",
      width: 1200,
      height: 630,
      alt: "Evo Smart Technologies | Digital, Creative & Marketing Services",
    }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Evo Smart Technologies | Digital, Creative & Marketing Services",
    description,
    images: [{ url: "/og/home-v2.png", alt: "Evo Smart Technologies | Digital, Creative & Marketing Services" }],
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <a href="#main" className="skip-link">Skip to content</a>
        <SiteHeader />
        <MotionObserver />
        {children}
        <SiteFooter />
        <WhatsAppWidget />
      </body>
    </html>
  );
}

