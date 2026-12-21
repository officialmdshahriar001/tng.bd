import { groupArtwork, groupSymbol } from "@/content/identity";
import type { Metadata, Viewport } from "next";
import { Analytics } from "@/components/Analytics";
import { Footer, Header } from "@/components/Shell";
import { groupPositioning, origin } from "@/lib/content";
import "./globals.css";
import "./homepage.css";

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
      <head>
        <link
          rel="stylesheet"
          href="https://cdn.chatzy.ai/icons/5ab07987-b5db-477c-82ff-1287e0883acb"
        />
        <script
          src="https://cdn.chatzy.ai/icons/56706cc4-b3ba-4eba-9610-f2fb07008a5c"
          id="85b730ed-d868-4f41-8647-6061f1b2f654"
          className="chatzy_widget_script"
          defer
        />
      </head>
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
