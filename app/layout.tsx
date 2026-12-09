import { corporate } from "@/content/corporate";
import { groupArtwork, groupSymbol } from "@/content/identity";
import type { Metadata, Viewport } from "next";
import { Analytics } from "@/components/Analytics";
import { Footer, Header } from "@/components/Shell";
import { groupPositioning, origin } from "@/lib/content";
import "./globals.css";

export const viewport: Viewport = {
  colorScheme: "light",
  themeColor: "#ffffff",
};

export const metadata: Metadata = {
  metadataBase: new URL(origin),
  title: { default: "TNG GROUP BD", template: "%s | TNG GROUP BD" },
  description: groupPositioning,
  icons: { icon: groupSymbol.src },
  robots:
    process.env.VERCEL_ENV === "preview"
      ? { index: false, follow: false }
      : { index: true, follow: true },
};
export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>
        <a className="skip" href="#main">
          Skip to content
        </a>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "Organization",
              name: "TNG GROUP BD",
              legalName: "TNG BD LTD",
              address: { "@type": "PostalAddress", streetAddress: corporate.mainOffice, addressCountry: "BD" },
              logo: origin + groupArtwork.src,
              url: origin,
              description: groupPositioning,
            }).replace(/</g, "\\u003c"),
          }}
        />
        <Analytics />
        <Header />
        {children}
        <Footer />
      </body>
    </html>
  );
}
