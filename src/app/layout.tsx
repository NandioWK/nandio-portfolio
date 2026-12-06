import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import { portfolioData } from "@/data/portfolio";
import "./globals.css";

const spaceGrotesk = localFont({
  src: "./fonts/space-grotesk-latin.woff2",
  variable: "--font-space-grotesk",
  weight: "400 700",
  display: "swap",
});

const inter = localFont({
  src: "./fonts/inter-latin.woff2",
  variable: "--font-inter",
  weight: "400 800",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(portfolioData.meta.canonicalUrl),
  title: portfolioData.meta.siteTitle,
  description: portfolioData.meta.siteDescription,
  keywords: [...portfolioData.meta.keywords],
  authors: [{ name: portfolioData.identity.fullName }],
  creator: portfolioData.identity.fullName,
  openGraph: {
    title: portfolioData.meta.siteTitle,
    description: portfolioData.meta.siteDescription,
    url: portfolioData.meta.canonicalUrl,
    siteName: portfolioData.identity.fullName,
    locale: "en_US",
    type: "website",
    images: [
      {
        url: portfolioData.meta.ogImage,
        width: 800,
        height: 800,
        alt: portfolioData.identity.portraitAlt,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: portfolioData.meta.siteTitle,
    description: portfolioData.meta.siteDescription,
    images: [portfolioData.meta.ogImage],
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#F3F7FC" },
    { media: "(prefers-color-scheme: dark)", color: "#02122F" },
  ],
};

const themeInitScript = `
(function() {
  try {
    var stored = localStorage.getItem('nandio_theme');
    if (stored === 'dark') {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  } catch (e) {}
})();
`;

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${spaceGrotesk.variable} ${inter.variable}`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
      </head>
      <body className="antialiased">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-full focus:border-[3px] focus:border-[#02122F] focus:bg-[#3DFFA2] focus:px-5 focus:py-2.5 focus:font-display focus:text-sm focus:font-extrabold focus:text-[#02122F] focus:shadow-[4px_4px_0_#FF4FD8]"
        >
          Skip to main content
        </a>
        {children}
      </body>
    </html>
  );
}
