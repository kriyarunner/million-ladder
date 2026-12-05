import type { Metadata } from "next";
import LegalPage from "../../../components/LegalPage";

export const metadata: Metadata = {
  title: "Términos – Million Ladder",
  description:
    "Términos de uso de Million Ladder, una app para motivarte a ordenar y vender. No es asesoramiento financiero.",
  alternates: {
    canonical: "https://millionladder.com/es/terms",
    languages: {
      "da-DK": "https://millionladder.com/terms",
      en: "https://millionladder.com/en/terms",
      es: "https://millionladder.com/es/terms",
      "x-default": "https://millionladder.com/terms",
    },
  },
  openGraph: {
    title: "Términos – Million Ladder",
    description:
      "Términos de uso de Million Ladder, una app para motivarte a ordenar y vender. No es asesoramiento financiero.",
    url: "https://millionladder.com/es/terms",
    locale: "es_ES",
    type: "website",
    images: ["/og-image.png"],
  },
};

export default function TermsPage() {
  return (
    <LegalPage
      lang="es"
      title="Términos de uso"
      updated="27 de junio de 2026"
      intro="Estos términos se aplican al uso de la app Million Ladder y de millionladder.com. Al usar la app, aceptas estos términos."
      sections={[
        {
          h: "1. Qué es Million Ladder",
          p: "Million Ladder es una app para motivarte a ordenar y vender. Te ayuda a registrar compras y ventas y a seguir tu camino hacia un millón simbólico en 37 pasos. Es una herramienta de estructura, disciplina y entretenimiento, no un producto financiero.",
        },
        {
          h: "2. No es asesoramiento financiero",
          p: "La app no ofrece asesoramiento financiero, de inversión, fiscal ni legal. Todo el contenido es solo para motivación y visión general. Decide siempre tú, con ayuda de un asesor cualificado cuando haga falta.",
        },
        {
          h: "3. Sin promesa de beneficio",
          p: "No garantizamos beneficios ni resultados. La idea de “37 pasos hacia un millón” es una meta y un reto, no una promesa. Tus resultados dependen por completo de tus propios pasos y decisiones.",
        },
        {
          h: "4. Tu responsabilidad",
          p: "Tú eres responsable de tus compras, ventas, precios, impuestos y de cumplir la ley aplicable. Vende solo lo que legalmente puedes vender, y hazlo de forma responsable y honesta.",
        },
        {
          h: "5. Limitación de responsabilidad",
          p: "La app se ofrece “tal cual”, sin garantías de ningún tipo. En la medida permitida por la ley, no respondemos de pérdidas, lucro cesante ni daños derivados del uso de la app.",
        },
        {
          h: "6. Tus datos",
          p: "La app funciona sin conexión y nunca pedimos tu nombre ni tu email — sigues en el anonimato. Lee más en la política de privacidad.",
        },
        {
          h: "7. Cambios",
          p: "Podemos actualizar estos términos de vez en cuando. Los cambios importantes se publicarán en esta página.",
        },
        {
          h: "8. Ley aplicable",
          p: "Estos términos se rigen por la ley danesa.",
        },
      ]}
    />
  );
}
