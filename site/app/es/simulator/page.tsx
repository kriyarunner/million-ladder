import type { Metadata } from "next";
import Simulator from "@/components/Simulator";

export const metadata: Metadata = {
  title: "La calculadora de la escalera — ¿Cuántos pasos hacen falta? | Million Ladder",
  description:
    "Mira lo rápido que pueden crecer los pasos pequeños cuando reinviertes el beneficio. Un cálculo simple y honesto — no una promesa de rentabilidad.",
  alternates: {
    canonical: "https://millionladder.com/es/simulator",
    languages: {
      "da-DK": "https://millionladder.com/simulator",
      en: "https://millionladder.com/en/simulator",
      es: "https://millionladder.com/es/simulator",
      "x-default": "https://millionladder.com/simulator",
    },
  },
  openGraph: {
    title: "¿Cuántos pasos hacen falta? — Million Ladder",
    description:
      "Mueve los números y mira el poder de reinvertir, paso a paso.",
    url: "https://millionladder.com/es/simulator",
    locale: "es_ES",
    type: "website",
    images: ["/og-image.png"],
  },
};

export default function SimulatorPage() {
  return <Simulator lang="es" />;
}
