import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "CeylonTrace",
  description: "Scan any product and find out if it truly supports Sri Lankan businesses. CeylonTrace makes it easy to shop authentic Ceylon products.",
  keywords: "Sri Lankan products, Ceylon products, product scanner, support local business, Sri Lanka, Ceylon trace, authentic Ceylon, Sri Lankan brands",
  authors: [{ name: "CeylonTrace" }],
  openGraph: {
    title: "CeylonTrace",
    description: "Scan any product and find out if it truly supports Sri Lankan businesses. Shop authentic Ceylon products with confidence.",
    type: "website",
    locale: "en_LK",
    siteName: "CeylonTrace",
  },
  twitter: {
    card: "summary_large_image",
    title: "CeylonTrace - Shop Authentic Ceylon Made Easy",
    description: "Scan any product and find out if it truly supports Sri Lankan businesses. Discover authentic Ceylon products.",
  },
  robots: {
    index: true,
    follow: true,
  },
  alternates: {
    canonical: "https://ceylontrace.com",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        {/* Multiple favicon formats for better browser support */}
        <link rel="icon" type="image/png" sizes="32x32" href="/sl.png" />
        <link rel="icon" type="image/png" sizes="16x16" href="/sl.png" />
        <link rel="shortcut icon" href="/sl.png" />
        
        {/* Apple touch icons */}
        <link rel="apple-touch-icon" sizes="180x180" href="/sl.png" />
        <link rel="apple-touch-icon" sizes="152x152" href="/sl.png" />
        <link rel="apple-touch-icon" sizes="144x144" href="/sl.png" />
        <link rel="apple-touch-icon" sizes="120x120" href="/sl.png" />
        <link rel="apple-touch-icon" sizes="114x114" href="/sl.png" />
        <link rel="apple-touch-icon" sizes="76x76" href="/sl.png" />
        <link rel="apple-touch-icon" sizes="72x72" href="/sl.png" />
        <link rel="apple-touch-icon" sizes="60x60" href="/sl.png" />
        <link rel="apple-touch-icon" sizes="57x57" href="/sl.png" />
        
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <meta name="theme-color" content="#1a365d" />
        <meta name="apple-mobile-web-app-capable" content="yes" />
        <meta name="apple-mobile-web-app-status-bar-style" content="default" />
        <meta name="apple-mobile-web-app-title" content="CeylonTrace" />
        <meta name="application-name" content="CeylonTrace" />
        <meta name="msapplication-TileColor" content="#1a365d" />
        <meta name="msapplication-config" content="/browserconfig.xml" />
      </head>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}