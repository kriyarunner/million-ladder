import type { Metadata } from "next";
import BlogList from "@/components/BlogList";

export const metadata: Metadata = {
  title: "Guías y mentalidad — Million Ladder",
  description:
    "Guías tranquilas y prácticas para ordenar, vender mejor y crear el hábito de Million Ladder. Sin exageraciones: solo lo que funciona.",
  alternates: {
    canonical: "https://millionladder.com/es/blog",
    languages: {
      "da-DK": "https://millionladder.com/blog",
      en: "https://millionladder.com/en/blog",
      es: "https://millionladder.com/es/blog",
      "x-default": "https://millionladder.com/blog",
    },
  },
  openGraph: {
    title: "Guías y mentalidad — Million Ladder",
    description:
      "Guías prácticas sobre ordenar, vender mejor y construir un hábito que dura.",
    url: "https://millionladder.com/es/blog",
    locale: "es_ES",
    type: "website",
    images: ["/og-image.png"],
  },
};

export default function BlogPage() {
  return <BlogList lang="es" />;
}
