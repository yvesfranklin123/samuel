import type { Metadata } from "next";

// Imports
import HomeSidebar from "@/components/home/HomeSidebar";
import HeroSlider from "@/components/home/HeroSlider";
import ProductTabs from "@/components/home/ProductTabs";
import DealsSection from "@/components/home/DealsSection";
import Banners from "@/components/home/Banners";
import CategorySlider3 from "@/components/home/CategorySlider3";
import BottomColumns from "@/components/home/BottomColumns";
import FeatureIcons from "@/components/home/FeatureIcons";
import Newsletter from "@/components/home/Newsletter";

export const metadata: Metadata = {
  title: "Nest - Home 3",
  description: "Homepage variation 3",
};

export default function Home3() {
  return (
    <main className="main">
      <div className="container mb-30">
        <div className="row flex-row-reverse">
          
          {/* --- A. COLONNE CONTENU (DROITE) --- */}
          <div className="col-lg-4-5">
            <HeroSlider /> 
            <ProductTabs />
            <DealsSection />
            <Banners />
          </div>

          {/* --- B. COLONNE SIDEBAR (GAUCHE) --- */}
          <div className="col-lg-1-5 primary-sidebar pt-30">
             {/* 👇 C'est ICI que la magie opère : 
                 On crée une "boîte" collante À L'INTÉRIEUR de la colonne.
                 La colonne (col-lg-1-5) va s'étirer sur toute la hauteur,
                 mais cette div va glisser dedans.
             */}
             <div className="sticky-sidebar">
                <HomeSidebar />
             </div>
          </div>

        </div>
      </div>

      {/* --- C. RESTE DE LA PAGE --- */}
      <CategorySlider3 />
      <BottomColumns />
      <Newsletter />
      <FeatureIcons />
    </main>
  );
}