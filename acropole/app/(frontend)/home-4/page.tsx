import type { Metadata } from "next";

// Imports
import HeroSlider4 from "@/components/home/HeroSlider4"; // Nouveau slider
import HomeSidebar from "@/components/home/HomeSidebar"; // Même sidebar que Home 3
import ProductTabs from "@/components/home/ProductTabs";
import DealsSection from "@/components/home/DealsSection";
import Banners from "@/components/home/Banners";
import CategorySlider3 from "@/components/home/CategorySlider3"; // Slider 8 cols
import BottomColumns from "@/components/home/BottomColumns";
import FeatureIcons from "@/components/home/FeatureIcons";
import Newsletter from "@/components/home/Newsletter";
import CategorySlider2 from "@/components/home/CategorySlider2";

export const metadata: Metadata = {
  title: "Nest - Home 4",
  description: "Homepage variation 4",
};

export default function Home4() {
  return (
    <main className="main">
      
      {/* 1. HERO SLIDER (Pleine largeur relative au container principal, mais hors de la grid sidebar) */}
      <div className="container mb-30">
          <HeroSlider4 />
      </div>

      {/* 2. GRILLE PRINCIPALE */}
      <div className="container mb-30">
        <div className="row">
          
          {/* --- A. COLONNE CONTENU (DROITE, 80%) --- */}
          {/* Note: Pour respecter l'ordre visuel (Contenu puis Sidebar à droite), on garde cet ordre.
              Si vous voulez Sidebar à Gauche, inversez l'ordre des blocs div ci-dessous */}
          
          <div className="col-lg-4-5">
            <ProductTabs />
            <DealsSection />
            <Banners />
          </div>

          {/* --- B. COLONNE SIDEBAR (GAUCHE ou DROITE) --- */}
          {/* Dans votre HTML Home 4, elle est à la fin du code, donc elle s'affichera à DROITE par défaut */}
          <div className="col-lg-1-5 primary-sidebar sticky-sidebar pt-30">
             <div className="sticky-sidebar">
                <HomeSidebar />
             </div>
          </div>

        </div>
      </div>

      {/* --- C. RESTE DE LA PAGE --- */}
      <CategorySlider2 />
      <BottomColumns />
      <Newsletter />
      <FeatureIcons />

    </main>
  );
}