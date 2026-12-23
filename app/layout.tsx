import type { Metadata } from "next";
import { Bebas_Neue, DM_Sans } from "next/font/google";
import { Navigation } from "@/components/Navigation";
import { MotionProvider } from "@/components/MotionProvider";
import { SITE_CONFIG } from "@/lib/constants";
import "./globals.css";

const bebasNeue = Bebas_Neue({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-bebas-neue",
  display: "swap",
});

const dmSans = DM_Sans({
  subsets: ["latin"],
  weight: ["300", "400", "500", "700"],
  variable: "--font-dm-sans",
  display: "swap",
});

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: SITE_CONFIG.name,
  url: SITE_CONFIG.url,
  jobTitle: SITE_CONFIG.title,
  worksFor: { "@type": "Organization", name: "Banrural" },
  address: { "@type": "PostalAddress", addressLocality: "Guatemala City", addressCountry: "GT" },
  sameAs: [SITE_CONFIG.linkedin],
};

export const metadata: Metadata = {
  metadataBase: new URL(SITE_CONFIG.url),
  alternates: { canonical: "/" },
  title: "Pablo Rodriguez — Product Design Lead",
  description:
    "Product Design Lead at Banrural. I lead mobile banking design and founded the Aurora design system. Based in Guatemala City.",
  openGraph: {
    title: "Pablo Rodriguez — Product Design Lead",
    description:
      "I lead mobile banking design at Banrural and founded the Aurora design system.",
    type: "website",
    url: "/",
    images: [{ url: "/og/home.jpg", width: 1200, height: 630, alt: "Pablo Rodriguez, Product Design Lead" }],
  },
  twitter: { card: "summary_large_image" },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      data-scroll-behavior="smooth"
      className={`${bebasNeue.variable} ${dmSans.variable} scroll-smooth`}
    >
      <body className="bg-white text-black antialiased">
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
        <a
          href="#content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[70] focus:bg-black focus:text-white focus:px-5 focus:py-3 font-sans text-sm"
        >
          Skip to content
        </a>
        <MotionProvider>
          <Navigation />
          <div id="content" tabIndex={-1} className="outline-none">
            {children}
          </div>
        </MotionProvider>
      </body>
    </html>
  );
}
