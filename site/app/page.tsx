import type { Metadata } from "next";
import Landing from "@/components/Landing";

export const metadata: Metadata = {
  title: "Million Ladder — Fra 0 til 1.000.000 kr. i 37 handler",
  description:
    "Hvem vil ikke være millionær? Ryd op, sælg og geninvester dig op ad trappen — Million Ladder viser altid dit næste trin mod 1.000.000 kr. Gratis. Offline. Til iOS & Android.",
  alternates: {
    canonical: "https://millionladder.com/",
    languages: {
      "da-DK": "https://millionladder.com/",
      en: "https://millionladder.com/en",
      es: "https://millionladder.com/es",
      "x-default": "https://millionladder.com/",
    },
  },
  openGraph: {
    title: "Million Ladder — Fra 0 til 1.000.000 kr. i 37 handler",
    description:
      "Hvem vil ikke være millionær? Ryd op, sælg og geninvester dig op ad trappen. Million Ladder viser altid dit næste trin mod en million.",
    url: "https://millionladder.com/",
    locale: "da_DK",
    type: "website",
    images: ["/og-image.png"],
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "SoftwareApplication",
  name: "Million Ladder",
  operatingSystem: "iOS, Android",
  applicationCategory: "FinanceApplication",
  description:
    "Fra 0 til 1.000.000 kr. i 37 handler. Ryd op, sælg og geninvester dig op ad trappen. Altid dit næste trin.",
  url: "https://millionladder.com/",
  inLanguage: "da-DK",
  offers: { "@type": "Offer", price: "0", priceCurrency: "DKK" },
  publisher: { "@id": "https://millionladder.com/#org" },
};

export default function Page() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <Landing />
    </>
  );
}
