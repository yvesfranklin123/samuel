import type { Metadata, Viewport } from "next";
import { Inter } from "next/font/google";
import "./globals.css"; // Tailwind charge ici
import "aos/dist/aos.css"; // Animations AOS
import InitAOS from "@/components/elements/InitAOS";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import Preloader from "@/components/elements/Preloader";
import { AuthProvider } from '@/contexts/AuthContext';
import { BasketProvider } from "@/contexts/BasketContext";

const inter = Inter({ subsets: ["latin"] });

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 1,
  userScalable: false,
};

export const metadata: Metadata = {
  title: {default:"Acropole",template: "Acropole - %s"},
  description: "Acropole",
  icons: {
    icon: "/assets/imgs/theme/Sans titre.png",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fr">
      <head>
        {/* 👇 CHARGEMENT MANUEL DES CSS DU TEMPLATE DEPUIS LE DOSSIER PUBLIC */}
        
        {/* 1. Les librairies (Bootstrap, Icons) */}
        <link rel="stylesheet" href="/assets/css/vendors/normalize.css" />
        <link rel="stylesheet" href="/assets/css/vendors/bootstrap.min.css" />
        <link rel="stylesheet" href="/assets/css/vendors/uicons-regular-straight.css" />
        
        {/* 2. Le style principal du thème Nest */}
        <link rel="stylesheet" href="/assets/css/main.css" />
      </head>
      
      <body className={inter.className} suppressHydrationWarning={true}>
        
        <Preloader />
        <InitAOS />
        <AuthProvider>

          <BasketProvider>
          
          <Header />
          {children}
          <Footer />
          </BasketProvider>
        </AuthProvider>
        
      </body>
    </html>
  );
}