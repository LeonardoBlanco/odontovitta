import type { Metadata } from "next";
import { Plus_Jakarta_Sans, Outfit } from "next/font/google";
import "./globals.css";

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-jakarta",
  display: "swap",
});

const outfit = Outfit({
  subsets: ["latin"],
  variable: "--font-outfit",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://odontovitta.com.br"),
  title: "OdontoVitta | Clínica Odontológica — Seu sorriso merece um cuidado extraordinário",
  description:
    "Clínica odontológica especializada em estética dental, implantes, ortodontia e cuidados completos para o seu sorriso. Agende sua avaliação.",
  keywords: [
    "Clínica odontológica",
    "Dentista Av Paulista",
    "Implantes Dentários",
    "Invisalign São Paulo",
    "Lentes de contato dental",
    "Clareamento dental",
    "Harmonização orofacial",
    "OdontoVitta",
  ],
  authors: [{ name: "OdontoVitta Clínica Odontológica" }],
  openGraph: {
    title: "OdontoVitta | Clínica Odontológica Premium",
    description:
      "Odontologia moderna, tecnologia avançada e atendimento humanizado para transformar seu sorriso.",
    url: "https://odontovitta.com.br",
    siteName: "OdontoVitta",
    locale: "pt_BR",
    type: "website",
    images: [
      {
        url: "/images/hero-dentist.png",
        width: 1200,
        height: 630,
        alt: "OdontoVitta Clínica Odontológica",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "OdontoVitta | Clínica Odontológica Premium",
    description:
      "Odontologia moderna, tecnologia avançada e atendimento humanizado em São Paulo.",
    images: ["/images/hero-dentist.png"],
  },
  icons: {
    icon: "/favicon.ico",
  },
};

const jsonLdSchema = {
  "@context": "https://schema.org",
  "@type": "DentalClinic",
  name: "OdontoVitta Clínica Odontológica",
  image: "https://odontovitta.com.br/images/hero-dentist.png",
  telePhone: "+5511999999999",
  email: "contato@odontovitta.com.br",
  address: {
    "@type": "PostalAddress",
    streetAddress: "Av. Paulista, 1000",
    addressLocality: "São Paulo",
    addressRegion: "SP",
    postalCode: "01310-100",
    addressCountry: "BR",
  },
  geo: {
    "@type": "GeoCoordinates",
    latitude: -23.565,
    longitude: -46.65,
  },
  openingHoursSpecification: [
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
      opens: "08:00",
      closes: "19:00",
    },
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: ["Saturday"],
      opens: "08:00",
      closes: "13:00",
    },
  ],
  aggregateRating: {
    "@type": "AggregateRating",
    ratingValue: "4.9",
    reviewCount: "520",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR" suppressHydrationWarning className={`${jakarta.variable} ${outfit.variable} scroll-smooth`}>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLdSchema) }}
        />
      </head>
      <body suppressHydrationWarning className="font-sans antialiased bg-white text-slate-800">
        {children}
      </body>
    </html>
  );
}
