import { Plus_Jakarta_Sans, Inter } from "next/font/google";
import "./globals.css";
import { site } from "@/data/site";
import ScrollProgress from "@/components/ScrollProgress";

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["500", "600", "700", "800"],
  variable: "--font-jakarta",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: `${site.name} — ${site.tagline}`,
    template: `%s — ${site.name}`,
  },
  description: site.description,
  keywords: [
    "jasa bimbingan skripsi",
    "konsultasi skripsi",
    "pendampingan penelitian",
    "bimbingan proposal skripsi",
    "Konco Lulus Academy",
  ],
  authors: [{ name: site.name }],
  icons: {
    icon: "/assets/logo-kl.jpg",
    apple: "/assets/logo-kl.jpg",
  },
  openGraph: {
    type: "website",
    locale: "id_ID",
    url: site.url,
    title: `${site.name} — ${site.tagline}`,
    description: site.description,
    siteName: site.name,
    images: [
      {
        url: "/assets/logo-kl.jpg",
        width: 1254,
        height: 1254,
        alt: site.name,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `${site.name} — ${site.tagline}`,
    description: site.description,
    images: ["/assets/logo-kl.jpg"],
  },
  robots: {
    index: true,
    follow: true,
  },
};

export const viewport = {
  themeColor: "#0f2947",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "ProfessionalService",
    name: site.name,
    description: site.description,
    url: site.url,
    email: site.email,
    telephone: `+${site.whatsapp}`,
    areaServed: "ID",
    sameAs: [site.instagramUrl],
  };

  return (
    <html lang="id" className={`${jakarta.variable} ${inter.variable}`}>
      <body className="font-body antialiased">
        <ScrollProgress />
        {children}
        <script
          type="application/ld+json"
          // eslint-disable-next-line react/no-danger
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </body>
    </html>
  );
}
