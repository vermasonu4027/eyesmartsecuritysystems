import type { Metadata, Viewport } from "next";
import { Plus_Jakarta_Sans, Inter } from "next/font/google";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { FloatingActions } from "@/components/layout/FloatingActions";
import { MobileActionBar } from "@/components/layout/MobileActionBar";
import { ConsentNotice } from "@/components/layout/ConsentNotice";
import { SkipLink } from "@/components/layout/SkipLink";
import { GoogleAnalytics, analyticsEnabled } from "@/components/analytics/GoogleAnalytics";
import { Toaster } from "sonner";
import { SITE_URL } from "@/lib/constants";
import "./globals.css";

const plusJakartaSans = Plus_Jakarta_Sans({
  variable: "--font-plus-jakarta-sans",
  subsets: ["latin"],
  weight: ["500", "600", "700", "800"],
  display: "swap",
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["400", "500"],
  display: "swap",
});

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#16a34a",
};

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    template: "%s | Eye Smart Security Systems",
    default: "Commercial CCTV & Security for Shops, Offices & Cafés | Eye Smart, Delhi NCR",
  },
  description:
    "Commercial CCTV, biometric attendance and access control for shops, offices and cafés across Delhi NCR & Agra since 2013. Free site survey, starter kits from ₹18,999 + GST, 1–2 day installation, AMC & repair.",
  openGraph: {
    type: "website",
    locale: "en_IN",
    siteName: "Eye Smart Security Systems",
  },
  appleWebApp: {
    capable: true,
    statusBarStyle: "default",
    title: "Eye Smart Security",
  },
  formatDetection: {
    telephone: true,
    email: true,
    address: true,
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
      className={`${plusJakartaSans.variable} ${inter.variable} h-full antialiased`}
      suppressHydrationWarning
    >
      <body className="min-h-full flex flex-col bg-background text-foreground">
        <SkipLink />
        <Header />
        <main id="main-content" className="flex-1">
          {children}
        </main>
        <Footer />
        <FloatingActions />
        <MobileActionBar />
        {analyticsEnabled && <ConsentNotice />}
        <GoogleAnalytics />
        <Toaster position="top-center" offset={80} />
      </body>
    </html>
  );
}
