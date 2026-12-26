import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Abduljalal Yusuf Nadabo | Vaccinology & Global Health",
  description: "Pharmacist, vaccinologist and global health professional working across vaccine innovation, regulatory science and immunisation systems.",
  metadataBase: new URL("https://abduljalal-yusuf-nadabo.vercel.app"),
  openGraph: {
    title: "Abduljalal Yusuf Nadabo",
    description: "Advancing vaccine innovation. Strengthening health systems.",
    type: "website"
  }
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}