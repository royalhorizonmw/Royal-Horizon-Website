import type { Metadata, Viewport } from "next";
import { Manrope, Sora } from "next/font/google";
import Script from "next/script";
import { Analytics } from "@vercel/analytics/next";
import { PageviewTracker } from "./pageview-tracker";
import "./globals.css";

const manrope = Manrope({
  variable: "--font-manrope",
  subsets: ["latin"],
  display: "swap",
});

const sora = Sora({
  variable: "--font-sora",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://www.royalhorizonmw.com"),
  title: {
    default: "Institutional Supply & Solutions Malawi | Royal Horizon",
    template: "%s | Royal Horizon Limited",
  },
  description:
    "Royal Horizon supplies medical, laboratory, ICT, solar, industrial and general procurement solutions to institutions across Malawi. Request a quotation.",
  keywords: [
    "institutional suppliers Malawi",
    "medical supplies Malawi",
    "laboratory equipment Malawi",
    "ICT suppliers Lilongwe",
    "solar solutions Malawi",
    "general procurement Malawi",
    "Royal Horizon Limited",
  ],
  authors: [{ name: "Royal Horizon Limited" }],
  creator: "Royal Horizon Limited",
  publisher: "Royal Horizon Limited",
  category: "Institutional supply and procurement",
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "en_MW",
    url: "/",
    siteName: "Royal Horizon Limited",
    title: "Institutional Supply & Solutions Across Malawi",
    description:
      "Dependable healthcare, industrial and general supply, ICT, commercial printing, facilities and energy solutions for organisations across Malawi.",
    images: [
      {
        url: "/opengraph-image",
        width: 1200,
        height: 630,
        alt: "Royal Horizon Limited — Supplying Solutions, Building Success.",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Institutional Supply & Solutions Across Malawi",
    description:
      "Dependable procurement, technology and infrastructure solutions from Royal Horizon Limited.",
    images: ["/opengraph-image"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#ffffff" },
    { media: "(prefers-color-scheme: dark)", color: "#202b39" },
  ],
};

const themeInitScript = `(function(){
  var media = window.matchMedia("(prefers-color-scheme: dark)");
  function sync(){ document.documentElement.classList.toggle("dark",media.matches); }
  sync();
  if(media.addEventListener)media.addEventListener("change",sync);
  else media.addListener(sync);
})();`;

const organizationSchema = {
  "@context": "https://schema.org",
  "@type": ["Organization", "LocalBusiness"],
  "@id": "https://www.royalhorizonmw.com/#organization",
  name: "Royal Horizon Limited",
  url: "https://www.royalhorizonmw.com",
  logo: "https://www.royalhorizonmw.com/rh-logo-orange-cropped.png",
  description:
    "A Malawian integrated solutions company providing medical, laboratory, ICT, solar, industrial and general institutional supplies.",
  slogan: "Supplying Solutions, Building Success.",
  telephone: "+265880273292",
  email: "royalhorizonmw@gmail.com",
  address: {
    "@type": "PostalAddress",
    streetAddress: "Synergy CoWorks, Plot 526 Songwe Street, New Area 12",
    addressLocality: "Lilongwe",
    addressCountry: "MW",
  },
  geo: {
    "@type": "GeoCoordinates",
    latitude: -13.9551086711604,
    longitude: 33.815891197177606,
  },
  areaServed: {
    "@type": "Country",
    name: "Malawi",
  },
  contactPoint: {
    "@type": "ContactPoint",
    telephone: "+265880273292",
    contactType: "sales",
    areaServed: "MW",
    availableLanguage: "English",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${manrope.variable} ${sora.variable} h-full antialiased`}
      suppressHydrationWarning
    >
      <body className="min-h-full flex flex-col">
        <Script
          id="theme-init"
          strategy="beforeInteractive"
          dangerouslySetInnerHTML={{ __html: themeInitScript }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(organizationSchema).replace(/</g, "\\u003c"),
          }}
        />
        {children}
        <Analytics />
        <PageviewTracker />
      </body>
    </html>
  );
}
