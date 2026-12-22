import type { Metadata } from "next";
import { Bebas_Neue, DM_Sans } from "next/font/google";
import { Navigation } from "@/components/Navigation";
import { MotionProvider } from "@/components/MotionProvider";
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

export const metadata: Metadata = {
  title: "Pablo Rodriguez — Product Design Lead",
  description:
    "Product Design Lead at Banrural. I lead mobile banking design and founded the Aurora design system. Based in Guatemala City.",
  openGraph: {
    title: "Pablo Rodriguez — Product Design Lead",
    description:
      "I lead mobile banking design at Banrural and founded the Aurora design system.",
    type: "website",
  },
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
        <MotionProvider>
          <Navigation />
          {children}
        </MotionProvider>
      </body>
    </html>
  );
}
