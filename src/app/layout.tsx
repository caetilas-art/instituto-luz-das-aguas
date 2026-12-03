import type { Metadata, Viewport } from "next";
import { Cormorant_Garamond, Plus_Jakarta_Sans } from "next/font/google";
import { SITE, SITE_URL } from "@/lib/site";
import "./globals.css";

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
  variable: "--font-cormorant",
  display: "swap",
});

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-jakarta",
  display: "swap",
});

const title = "Instituto Luz das Águas | Cultura de terreiro em Perus (SP)";
const description =
  "Liderado pela Mestra Bruna em Perus (SP), o Instituto Luz das Águas une cultura de terreiro, acolhimento e combate ao racismo religioso.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: title,
    template: "%s | Instituto Luz das Águas",
  },
  description,
  applicationName: SITE.name,
  authors: [{ name: "Mestra Bruna" }, { name: SITE.name }],
  creator: SITE.name,
  publisher: SITE.name,
  keywords: [
    "Instituto Luz das Águas",
    "Mestra Bruna",
    "Templo Luz das Águas",
    "combate ao racismo religioso",
    "direitos dos povos de terreiro",
    "cultura afro-indígena Perus",
    "protagonismo feminino no terreiro",
    "Ialorixás",
    "benzedeiras",
    "parteiras",
    "mulheres de terreiro",
    "intolerância religiosa",
    "Umbanda",
    "Quimbanda",
    "matriz africana",
    "cultura de terreiro",
    "Lei 14.532/2023",
    "Perus São Paulo",
    "Jaraguá",
    "acolhimento psicológico",
    "ONG Zona Noroeste São Paulo",
  ],
  category: "nonprofit",
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "pt_BR",
    url: "/",
    siteName: SITE.name,
    title,
    description,
    images: [
      {
        url: "/images/og-instituto-luz-das-aguas.jpg",
        width: 1200,
        height: 630,
        alt: "Logo do Instituto Luz das Águas com o lema “Cultivando essências, transformando vidas”.",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
    images: ["/images/og-instituto-luz-das-aguas.jpg"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large" },
  },
  formatDetection: { telephone: false },
};

export const viewport: Viewport = {
  themeColor: "#FAF6F0",
  width: "device-width",
  initialScale: 1,
};

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": ["NGO", "Organization"],
      "@id": `${SITE_URL}/#organizacao`,
      name: SITE.name,
      url: SITE_URL,
      logo: `${SITE_URL}/images/logo-instituto-luz-das-aguas.jpg`,
      image: [
        `${SITE_URL}/images/og-instituto-luz-das-aguas.jpg`,
        `${SITE_URL}/images/foto-01.jpg`,
        `${SITE_URL}/images/foto-02.jpg`,
      ],
      description: SITE.shortDescription,
      slogan: "Axé que acolhe, cultura que liberta, cuidado que transforma.",
      taxID: SITE.cnpj,
      founder: {
        "@type": "Person",
        name: "Mestra Bruna",
        jobTitle: "Liderança religiosa e fundadora",
      },
      address: {
        "@type": "PostalAddress",
        streetAddress: `${SITE.address.street} - ${SITE.address.district}`,
        addressLocality: SITE.address.city,
        addressRegion: SITE.address.state,
        addressCountry: SITE.address.country,
      },
      areaServed: [
        { "@type": "Place", name: "Perus, São Paulo - SP" },
        { "@type": "Place", name: "Jaraguá, São Paulo - SP" },
        { "@type": "Place", name: "Zona Noroeste de São Paulo" },
      ],
      knowsAbout: [
        "Cultura de terreiro",
        "Combate ao racismo religioso",
        "Direitos dos povos de terreiro",
        "Saberes afro-indígenas",
        "Protagonismo feminino",
        "Práticas integrativas e bem-estar",
        "Acolhimento psicológico",
        "Arte e poesia",
      ],
      contactPoint: {
        "@type": "ContactPoint",
        telephone: "+55-11-99699-5357",
        contactType: "community support",
        availableLanguage: ["pt-BR"],
      },
      sameAs: [SITE.instagramUrl],
    },
    {
      "@type": "WebSite",
      "@id": `${SITE_URL}/#website`,
      url: SITE_URL,
      name: SITE.name,
      inLanguage: "pt-BR",
      publisher: { "@id": `${SITE_URL}/#organizacao` },
    },
    {
      "@type": "WebPage",
      "@id": `${SITE_URL}/#pagina`,
      url: SITE_URL,
      name: title,
      description,
      inLanguage: "pt-BR",
      isPartOf: { "@id": `${SITE_URL}/#website` },
      about: { "@id": `${SITE_URL}/#organizacao` },
      primaryImageOfPage: {
        "@type": "ImageObject",
        url: `${SITE_URL}/images/og-instituto-luz-das-aguas.jpg`,
        width: 1200,
        height: 630,
      },
    },
  ],
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="pt-BR" className={`${cormorant.variable} ${jakarta.variable}`}>
      <body className="min-h-dvh antialiased">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
        />
        {children}
      </body>
    </html>
  );
}
