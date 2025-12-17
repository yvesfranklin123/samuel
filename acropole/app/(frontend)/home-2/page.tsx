import type { Metadata } from "next";

// 1. Imports des composants spécifiques Home 2
import HeroSlider2 from "@/components/home/HeroSlider2";
import Banner2 from "@/components/home/Banner2";

// 2. Imports des composants réutilisables
import CategorySlider from "@/components/home/CategorySlider";
import ProductTabs from "@/components/home/ProductTabs";
import BestSells from "@/components/home/BestSells";
import DealsSection from "@/components/home/DealsSection";
import BottomColumns from "@/components/home/BottomColumns";
import FeatureIcons from "@/components/home/FeatureIcons";
// Newsletter est souvent gérée dans le Footer ou juste avant, mais on peut la laisser ici si vous voulez l'afficher explicitement
import Newsletter from "@/components/home/Newsletter";
import Banners from "@/components/home/Banners";
import CategorySlider2 from "@/components/home/CategorySlider2";

export const metadata: Metadata = {
  title: "Nest - Home 2",
  description: "Homepage variation 2",
};

export default function Home2() {
  return (
    <main className="main">
      {/* 1. HERO SLIDER (Avec la pub latérale intégrée) */}
      <HeroSlider2 />

      {/* 2. CATEGORIES (Juste après le slider sur Index-2) */}
      

      {/* 3. BANNIÈRES (Les 3 petites pubs) */}
      <Banners />

      {/* 4. PRODUITS POPULAIRES (Grille de produits) */}
      <ProductTabs />

      {/* 5. MEILLEURES VENTES (Daily Best Sells) */}
      <BestSells />

      {/* 6. DEALS DU JOUR (Compte à rebours) */}
      <DealsSection />

      {/* 7. COLONNES DU BAS (Top Rated, Trending, etc.) */}
      <BottomColumns />

      {/* 8. ICONES DE SERVICES (En bas sur Index-2) */}
      {/* C'est la différence majeure : sur Home 2, c'est souvent juste avant le footer */}
      <CategorySlider2 />
      {/* 9. NEWSLETTER */}
      <Newsletter />
      <FeatureIcons />
    </main>
  );
}