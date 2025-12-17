import type { Metadata } from "next";

// Imports spécifiques Home 6
import HeroSection6 from "@/components/home/HeroSection6";
import TrendingProducts6 from "@/components/home/TrendingProducts6";

// Imports réutilisables
import BottomColumns from "@/components/home/BottomColumns";
import Newsletter from "@/components/home/Newsletter";
import DealsSection from "@/components/home/DealsSection";

export const metadata: Metadata = {
  title: "Nest - Home 6",
  description: "Homepage variation 6",
};

export default function Home6() {
  return (
    <main className="main">
      
      {/* 1. HERO RECHERCHE (Style spécifique Home 6) */}
      <HeroSection6 />

      {/* 2. TRENDING ITEMS (Grille sur fond gris) */}
      <TrendingProducts6 />
      <DealsSection />

      {/* 3. COLONNES DU BAS (Top Selling, etc.) */}
      <BottomColumns />
      

      {/* 4. NEWSLETTER */}
      {/* Dans Home 6, la newsletter est souvent juste avant le footer */}

    </main>
  );
}