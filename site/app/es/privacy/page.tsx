import type { Metadata } from "next";
import LegalPage from "../../../components/LegalPage";

export const metadata: Metadata = {
  title: "Privacidad – Million Ladder",
  description:
    "Política de privacidad de Million Ladder. La app nunca pide tu nombre ni tu email — sigues en el anonimato.",
  alternates: {
    canonical: "https://millionladder.com/es/privacy",
    languages: {
      "da-DK": "https://millionladder.com/privacy",
      en: "https://millionladder.com/en/privacy",
      es: "https://millionladder.com/es/privacy",
      "x-default": "https://millionladder.com/privacy",
    },
  },
  openGraph: {
    title: "Privacidad – Million Ladder",
    description:
      "Política de privacidad de Million Ladder. La app nunca pide tu nombre ni tu email — sigues en el anonimato.",
    url: "https://millionladder.com/es/privacy",
    locale: "es_ES",
    type: "website",
    images: ["/og-image.png"],
  },
};

export default function PrivacyPage() {
  return (
    <LegalPage
      lang="es"
      title="Política de privacidad"
      updated="30 de junio de 2026"
      intro="Recogemos lo mínimo — y nunca tu nombre, tu email ni otros datos personales en la app. Sigues en el anonimato."
      sections={[
        {
          h: "1. Eres anónimo en la app",
          p: "No necesitas nombre, email ni cuenta para usar la app. No podemos identificarte como persona.",
        },
        {
          h: "2. Datos anónimos de operaciones",
          p: "Para mejorar Million Ladder podemos recoger información anónima sobre operaciones (como tipo de producto, precio, categoría y país). Esos datos no van ligados a ti y no se pueden rastrear hasta ti como persona.",
        },
        {
          h: "3. Sin anuncios y sin venta de datos personales",
          p: "La app no tiene anuncios ni rastreadores publicitarios de terceros. Nunca vendemos información personal.",
        },
        {
          h: "4. La web (boletín)",
          p: "Si te apuntas con tu email, lo usamos solo para el boletín y para avisarte cuando se lance la app – nada más. Puedes darte de baja cuando quieras. Nuestro alojamiento puede tratar registros estándar del servidor (como la dirección IP) para el funcionamiento y la seguridad.",
        },
        {
          h: "5. Borrar tus datos",
          p: "Puedes borrar todos tus datos en cualquier momento con “Reiniciar el camino” en la app, o desinstalando la app.",
        },
        {
          h: "6. Transmisión del negocio",
          p: "Si Million Ladder se fusiona o se vende, los datos anónimos pueden incluirse en la transmisión.",
        },
        {
          h: "7. Menores",
          p: "La app no está dirigida a menores de 13 años.",
        },
        {
          h: "8. Contacto",
          p: "Si tienes preguntas sobre privacidad, puedes escribirnos.",
        },
      ]}
    />
  );
}
