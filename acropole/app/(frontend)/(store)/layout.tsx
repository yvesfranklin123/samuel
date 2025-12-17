import type { Metadata } from "next";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import MobileMenu from "@/components/layout/MobileMenu";
import QuickViewModal from "@/components/shop/QuickViewModal";

// Métadonnées par défaut pour la boutique (SEO)
export const metadata: Metadata = {
  title: "Nest Mart & Grocery - Boutique en ligne",
  description: "Achetez vos fruits, légumes et produits frais en ligne.",
};

export default function StoreLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      {/* --- MODALES & MENUS CACHÉS --- */}
      {/* Le QuickViewModal est placé ici pour être accessible par-dessus n'importe quelle page */}
      <QuickViewModal />
      
      {/* Le Menu Mobile est chargé ici mais caché par CSS (display: none) jusqu'à ce qu'on clique sur le burger */}
      <MobileMenu />

      {/* --- STRUCTURE PRINCIPALE --- */}
      
      {/* Le Header (Barre de recherche, Navigation, Compte) */}

      {/* Le contenu changeant (Home, Shop, etc.) */}
      {/* Note : On ne met pas de <main> ici car c'est généralement page.tsx qui porte la balise <main> avec ses propres classes */}
      {children}

      {/* Le Footer (Liens, Newsletter, Copyright) */}
    </>
  );
}