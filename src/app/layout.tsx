import type { Metadata, Viewport } from "next";
import { Cinzel, Plus_Jakarta_Sans } from "next/font/google";
import { FAQ_ITEMS, HERO_DATA, SITE_CONFIG } from "@/data/portfolio";
import "./globals.css";

const cinzel = Cinzel({
  subsets: ["latin"],
  weight: ["600", "700"],
  variable: "--font-cinzel",
  display: "swap",
});

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-jakarta",
  display: "swap",
});

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#0D0F14",
};

export const metadata: Metadata = {
  metadataBase: new URL(SITE_CONFIG.siteUrl),
  title: SITE_CONFIG.title,
  description: SITE_CONFIG.description,
  keywords: [
    "desenvolvedor web",
    "criação de sites alta performance",
    "desenvolvimento de aplicativos",
    "automação de processos",
    "business analyst",
    "Next.js",
    "portfólio desenvolvedor",
    "ramon.dev",
  ],
  authors: [{ name: SITE_CONFIG.author, url: SITE_CONFIG.siteUrl }],
  creator: SITE_CONFIG.author,
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "pt_BR",
    url: SITE_CONFIG.siteUrl,
    siteName: SITE_CONFIG.brand,
    title: SITE_CONFIG.title,
    description: SITE_CONFIG.description,
  },
  twitter: {
    card: "summary_large_image",
    title: SITE_CONFIG.title,
    description: SITE_CONFIG.description,
  },
  robots: {
    index: true,
    follow: true,
  },
};

function JsonLdSchemas() {
  const personSchema = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: SITE_CONFIG.author,
    alternateName: SITE_CONFIG.brand,
    url: SITE_CONFIG.siteUrl,
    jobTitle: "Desenvolvedor Full-Stack & Business Analyst",
    description: HERO_DATA.aeoSummary,
    sameAs: [SITE_CONFIG.linkedinUrl, SITE_CONFIG.githubUrl],
    knowsAbout: [
      "Desenvolvimento Web",
      "Aplicativos Personalizados",
      "Automação de Processos",
      "Next.js",
      "TypeScript",
      "Business Analysis",
    ],
  };

  const serviceSchema = {
    "@context": "https://schema.org",
    "@type": "ProfessionalService",
    name: SITE_CONFIG.brand,
    url: SITE_CONFIG.siteUrl,
    description: SITE_CONFIG.description,
    areaServed: "BR",
    serviceType: [
      "Desenvolvimento Web",
      "Desenvolvimento de Aplicativos",
      "Automação de Fluxos de Trabalho",
      "Consultoria de Soluções Digitais",
    ],
  };

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: FAQ_ITEMS.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.answer,
      },
    })),
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(personSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
    </>
  );
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="pt-BR"
      suppressHydrationWarning
      className={`${cinzel.variable} ${plusJakartaSans.variable}`}
    >
      <body
        suppressHydrationWarning
        className="min-h-screen bg-sumi text-washi antialiased selection:bg-ember selection:text-ink-contour"
      >
        <JsonLdSchemas />
        <div className="washi-grain-overlay" aria-hidden="true" />
        {children}
      </body>
    </html>
  );
}
