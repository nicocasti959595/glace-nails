import type { Metadata, Viewport } from "next";
import { Inter, Fraunces } from "next/font/google";
import "./globals.css";
import { site } from "@/lib/site";
import { localBusinessJsonLd, faqJsonLd } from "@/lib/seo";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const fraunces = Fraunces({
  variable: "--font-fraunces",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: `${site.brandFull} — Uñas, esculpidas y nail art en Palermo, CABA`,
    template: `%s | ${site.brandFull}`,
  },
  description:
    "Estudio de uñas en Palermo, CABA. Esmaltado semipermanente, uñas esculpidas, kapping en gel, manicura rusa, pedicura spa y nail art de autor. Materiales premium y esterilización real. Reservá tu turno por WhatsApp. Gift cards disponibles.",
  keywords: [
    "uñas Palermo",
    "esmaltado semipermanente CABA",
    "uñas esculpidas Buenos Aires",
    "manicura rusa Palermo",
    "nail art Buenos Aires",
    "kapping en gel",
    "pedicura spa CABA",
    "estudio de uñas Palermo",
    "gift card uñas",
  ],
  authors: [{ name: site.brandFull }],
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: site.locale,
    url: site.url,
    siteName: site.brandFull,
    title: `${site.brandFull} — Uñas de revista en Palermo`,
    description:
      "Semipermanente, esculpidas y nail art de autor en el corazón de Palermo. Materiales premium, esterilización real y reserva fácil por WhatsApp.",
  },
  twitter: {
    card: "summary_large_image",
    title: `${site.brandFull} — Estudio de uñas en Palermo`,
    description:
      "Semipermanente, esculpidas, manicura rusa y nail art. Reservá por WhatsApp. Gift cards disponibles.",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large" },
  },
  category: "Nail Salon",
};

export const viewport: Viewport = {
  themeColor: "#1a0a15",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="es-AR" className={`${inter.variable} ${fraunces.variable}`}>
      <body className="min-h-full flex flex-col">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(localBusinessJsonLd()) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd()) }}
        />
        {children}
      </body>
    </html>
  );
}
