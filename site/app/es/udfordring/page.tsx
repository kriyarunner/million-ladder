import type { Metadata } from "next";
import Challenge from "@/components/Challenge";

export const metadata: Metadata = {
  title: "El reto de 37 días — Million Ladder",
  description:
    "Un programa gratis y tranquilo, día a día: empieza con algo que ya tienes y construye el hábito que te sube por la escalera. 37 días, 37 pasos pequeños. Sin cuenta y sin promesas de dinero rápido.",
  alternates: {
    canonical: "https://millionladder.com/es/udfordring",
    languages: {
      "da-DK": "https://millionladder.com/udfordring",
      en: "https://millionladder.com/en/udfordring",
      es: "https://millionladder.com/es/udfordring",
      "x-default": "https://millionladder.com/udfordring",
    },
  },
  openGraph: {
    title: "El reto de 37 días — Million Ladder",
    description:
      "37 días, 37 pasos pequeños. Construye el hábito de Million Ladder, un paso tranquilo cada vez.",
    url: "https://millionladder.com/es/udfordring",
    locale: "es_ES",
    type: "website",
    images: ["/og-image.png"],
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "HowTo",
  name: "El reto de 37 días de Million Ladder",
  description:
    "Un programa gratis día a día que construye el hábito de Million Ladder: empieza con algo que tienes, vende, reinvierte y sube la escalera.",
  totalTime: "P37D",
  inLanguage: "es",
  step: [
    { "@type": "HowToStep", name: "Encuentra una cosa", position: 1 },
    { "@type": "HowToStep", name: "Pon un precio honesto", position: 2 },
    { "@type": "HowToStep", name: "Publícala", position: 3 },
    { "@type": "HowToStep", name: "Reinvierte el beneficio", position: 4 },
  ],
};

export default function UdfordringPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <Challenge lang="es" />
    </>
  );
}
