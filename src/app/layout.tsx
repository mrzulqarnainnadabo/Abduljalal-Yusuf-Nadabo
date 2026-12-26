import type { Metadata } from "next";
import "./globals.css";

const siteUrl = "https://abduljalal-yusuf-nadabo.vercel.app";
const title = "Abduljalal Yusuf Nadabo | Pharmacist & Vaccinologist";
const description = "Abduljalal Yusuf Nadabo is a pharmacist and vaccinologist working across vaccine innovation, regulatory science, immunisation systems and global health research.";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: { default: title, template: "%s | Abduljalal Yusuf Nadabo" },
  description,
  alternates: { canonical: "/" },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1, "max-video-preview": -1 }
  },
  openGraph: {
    title,
    description,
    url: siteUrl,
    siteName: "Abduljalal Yusuf Nadabo",
    locale: "en_NG",
    type: "profile"
  },
  twitter: { card: "summary", title, description, creator: "@ajnadabo" },
  authors: [{ name: "Abduljalal Yusuf Nadabo" }],
  category: "science"
};

const person = {
  "@context": "https://schema.org",
  "@type": "Person",
  "@id": siteUrl + "/#person",
  name: "Abduljalal Yusuf Nadabo",
  url: siteUrl,
  jobTitle: ["Pharmacist", "Vaccinologist", "Global Health Professional"],
  description,
  address: { "@type": "PostalAddress", addressCountry: "NG" },
  sameAs: [
    "https://x.com/ajnadabo",
    "https://www.linkedin.com/in/abduljalal-nadabo-16b153196/"
  ],
  alumniOf: [
    { "@type": "CollegeOrUniversity", name: "University of Siena" },
    { "@type": "CollegeOrUniversity", name: "Ahmadu Bello University" },
    { "@type": "CollegeOrUniversity", name: "Stellenbosch University" }
  ],
  knowsAbout: ["Vaccinology", "Vaccine innovation", "Pharmaceutical regulatory affairs", "Pharmacovigilance", "Immunisation systems", "Global health research"]
};

const website = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  "@id": siteUrl + "/#website",
  name: "Abduljalal Yusuf Nadabo",
  url: siteUrl,
  inLanguage: "en",
  publisher: { "@id": siteUrl + "/#person" }
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify([person, website]).replace(/</g, "\\u003c") }} />
    {children}
  </body></html>;
}