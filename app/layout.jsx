import { Archivo } from "next/font/google";
import { profile } from "../src/data/portfolio";
import { siteUrl } from "../src/data/site";
import "../src/styles.css";

const archivo = Archivo({ subsets: ["latin"], axes: ["wdth"], variable: "--font-archivo" });

export const metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Pratik Kulkarni — Senior Full-Stack Developer",
    template: "%s | Pratik Kulkarni",
  },
  description:
    "Pratik Kulkarni is a Senior Full-Stack Developer in Pune building React, FastAPI, IoT, API integration and enterprise product solutions.",
  keywords: [
    "Pratik Kulkarni",
    "Senior Full-Stack Developer",
    "React Developer",
    "FastAPI Developer",
    "Pune Developer",
  ],
  alternates: { canonical: "/" },
  authors: [{ name: "Pratik Kulkarni" }],
  creator: "Pratik Kulkarni",
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: siteUrl,
    title: "Pratik Kulkarni — Senior Full-Stack Developer",
    description:
      "Full-stack engineering, technical leadership, IoT integrations and production product delivery.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Pratik Kulkarni — Senior Full-Stack Developer",
    description: "Full-stack engineering, technical leadership and production product delivery.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export const viewport = {
  themeColor: "#08080d",
  width: "device-width",
  initialScale: 1,
};

const personSchema = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: "Pratik Kulkarni",
  jobTitle: "Senior Full-Stack Developer",
  email: `mailto:${profile.email}`,
  url: siteUrl,
  image: new URL("/images/pratik-kulkarni.jpeg", siteUrl).href,
  worksFor: { "@type": "Organization", name: "Integrated Active Monitoring Pvt. Ltd." },
  address: {
    "@type": "PostalAddress",
    addressLocality: "Pune",
    addressRegion: "Maharashtra",
    addressCountry: "IN",
  },
  sameAs: [profile.linkedin],
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={archivo.variable} data-scroll-behavior="smooth" suppressHydrationWarning>
      {/* Browser extensions add attributes to these tags before React starts; that is not a bug here. */}
      <head suppressHydrationWarning/>
      <body suppressHydrationWarning>
        {children}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personSchema) }}
        />
      </body>
    </html>
  );
}
