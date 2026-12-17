import type { Metadata } from "next";
import { Footer } from "@/components/footer";
import { Header } from "@/components/header";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://propertypathwaysglobal.com"),
  title: {
    default: "Property Pathways | International Property Information",
    template: "%s | Property Pathways",
  },
  description:
    "An international property information and enquiry platform for the United States, United Kingdom, Dubai and Africa.",
  applicationName: "Property Pathways",
  openGraph: {
    title: "Property Pathways",
    description:
      "Know the market. Understand the process. Explore property information across four international markets.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
        <a className="skip-link" href="#main-content">
          Skip to content
        </a>
        <Header />
        <main id="main-content">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
