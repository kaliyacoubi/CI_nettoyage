import type React from "react";
import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

// Optimisation de la police en préchargeant uniquement les sous-ensembles nécessaires
const inter = Inter({
  subsets: ["latin"],
  display: "swap", // Améliore le CLS (Cumulative Layout Shift)
  preload: true,
});

export const metadata: Metadata = {
  title: "CI.NETTOYAGE",
  description:
    "CI.NETTOYAGE vous offre des services de nettoyage de haute qualité pour particuliers et professionnels dans tout le Var. Ménage, débarras, nettoyage de copropriété et locaux professionnels.",
  keywords: "nettoyage, ménage, débarras, copropriété, vitre, fin de chantier, Toulon, La Seyne-sur-Mer, Var, PACA",
  openGraph: {
    title: "CI.NETTOYAGE - Services professionnels de nettoyage dans tout le Var",
    description: "Services de nettoyage professionnel pour particuliers et entreprises dans tout le Var",
    url: "https://ci-nettoyage.fr",
    siteName: "CI.NETTOYAGE",
    locale: "fr_FR",
    type: "website",
    images: [
      {
        url: "/images/ci-nettoyage-worker.png",
        width: 1200,
        height: 630,
        alt: "CI.NETTOYAGE - Services professionnels de nettoyage",
      },
    ],
  },
  icons: {
    icon: [
      { url: "/favicon-16x16.png", sizes: "16x16", type: "image/png" },
      { url: "/favicon-32x32.png", sizes: "32x32", type: "image/png" },
      { url: "/favicon-96x96.png", sizes: "96x96", type: "image/png" },
    ],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fr" className="scroll-smooth">
      <head>
        {/* Préchargement des ressources critiques */}
        <link rel="preload" href="/images/ci-nettoyage-worker.png" as="image" />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />

                    
        <link rel="shortcut icon" href="favicon.ico" type="image/x-icon"/>
        <link rel="icon" sizes="16x16" href="favicon-16.png" type="image/png"/>
        <link rel="icon" sizes="32x32" href="favicon-32.png" type="image/png"/>
        <link rel="icon" sizes="48x48" href="favicon-48.png" type="image/png"/>
        <link rel="icon" sizes="96x96" href="favicon-96.png" type="image/png"/>
        <link rel="icon" sizes="192x192" href="favicon-192.png" type="image/png"/>
        <link rel="apple-touch-icon" sizes="57x57" href="apple-touch-icon-57x57.png"/>
        <link rel="apple-touch-icon" sizes="60x60" href="apple-touch-icon-60x60.png"/>
        <link rel="apple-touch-icon" sizes="72x72" href="apple-touch-icon-72x72.png"/>
        <link rel="apple-touch-icon" sizes="80x80" href="apple-touch-icon-iphone.png"/>
        <link rel="apple-touch-icon" sizes="114x114" href="apple-touch-icon-114x114.png"/>
        <link rel="apple-touch-icon" sizes="120x120" href="apple-touch-icon-120x120.png"/>
        <link rel="apple-touch-icon" sizes="144x144" href="apple-touch-icon-144x144.png"/>
        <link rel="apple-touch-icon" sizes="167x167" href="apple-touch-icon-ipad-retina.png"/>
        <link rel="apple-touch-icon" sizes="180x180" href="apple-touch-icon-iphone-retina.png"/>            
        {/* Meta tags pour la compatibilité avec les applications Windows et autres */}
        <meta name="msapplication-TileColor" content="#ffffff" />
        <meta name="msapplication-TileImage" content="/ms-icon-144x144.png?v=2" />
        <meta name="theme-color" content="#ffffff" />
      </head>
      <body className={inter.className}>{children}</body>
    </html>
  );
}
