import type { Metadata, Viewport } from "next";
import "./globals.css";
import ThemeProvider from "@/components/ThemeProvider";
import SystemBackdrop from "@/components/SystemBackdrop";
import BackToTop from "@/components/BackToTop";
import MotionProvider from "@/components/MotionProvider";
import Navbar from "@/components/Navbar";
import SiteGate from "@/components/SiteGate";
import { SITE_URL } from "@/lib/site";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: "Abhishek Mathews — Senior Software Engineer",
  description: "The portfolio & curriculum vitæ of Abhishek Mathews — a Senior Software Engineer building cloud platforms, developer tools, and full-stack systems that hold up at scale.",
  keywords: ["Abhishek Mathews", "Software Engineer", "AWS", "TypeScript", "Python", "Cloud Engineer"],
  icons: {
    icon: [
      { url: "/favicon.ico" },
      { url: "/icon0.svg", type: "image/svg+xml" },
      { url: "/icon1.png", type: "image/png" },
    ],
    apple: "/apple-icon.png",
  },
  manifest: "/manifest.json",
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: dark)", color: "#0a0b0e" },
    { media: "(prefers-color-scheme: light)", color: "#0a0b0e" },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        {/* Skip the terminal gate before first paint if it was already unlocked this session. */}
        <script
          dangerouslySetInnerHTML={{
            __html:
              "try{if(sessionStorage.getItem('am-unlocked')==='1')document.documentElement.dataset.unlocked='1'}catch(e){}",
          }}
        />
        {/* Without scripts nothing can dismiss the terminal or run the
            entrance animations, so show the page as it is. */}
        <noscript
          dangerouslySetInnerHTML={{
            __html:
              '<style>.site-gate{display:none!important}[style*="opacity:0;"],[style$="opacity:0"]{opacity:1!important;transform:none!important;filter:none!important}</style>',
          }}
        />
        <link
          rel="preload"
          href="/fonts/familjen-grotesk-400-700.woff2"
          as="font"
          type="font/woff2"
          crossOrigin="anonymous"
        />
        <link
          rel="preload"
          href="/fonts/ibm-plex-mono-400-latin.woff2"
          as="font"
          type="font/woff2"
          crossOrigin="anonymous"
        />
        <link
          rel="preload"
          href="/fonts/ibm-plex-mono-500-latin.woff2"
          as="font"
          type="font/woff2"
          crossOrigin="anonymous"
        />
      </head>
      <body className="antialiased">
        <ThemeProvider>
          <MotionProvider>
            <SystemBackdrop />
            {/* The navbar and the terminal gate are mounted once here, so
                they stay put while only the page below them changes. */}
            <SiteGate>
              <Navbar />
              {children}
              <BackToTop />
            </SiteGate>
          </MotionProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
