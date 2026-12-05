import type { Metadata } from "next";
import Landing from "@/components/Landing";

export const metadata: Metadata = {
  title: "Million Ladder — De 0 a un millón en 37 pasos",
  description:
    "¿Quién no quiere ser millonario? Ordena, vende y reinvierte por la escalera. Million Ladder siempre te muestra el siguiente paso hacia un millón. Gratis. Sin conexión. Para iOS y Android.",
  alternates: {
    canonical: "https://millionladder.com/es",
    languages: {
      "da-DK": "https://millionladder.com/",
      en: "https://millionladder.com/en",
      es: "https://millionladder.com/es",
      "x-default": "https://millionladder.com/",
    },
  },
  openGraph: {
    title: "Million Ladder — De 0 a un millón en 37 pasos",
    description:
      "¿Quién no quiere ser millonario? Ordena, vende y reinvierte por la escalera. Million Ladder siempre te muestra el siguiente paso hacia un millón.",
    url: "https://millionladder.com/es",
    locale: "es_ES",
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
    "De 0 a un millón en 37 pasos. Ordena, vende y reinvierte por la escalera. Siempre tu siguiente paso.",
  url: "https://millionladder.com/es",
  inLanguage: "es",
  offers: { "@type": "Offer", price: "0", priceCurrency: "EUR" },
  publisher: { "@id": "https://millionladder.com/#org" },
};

export default function Page() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <Landing lang="es" />
    </>
  );
}
