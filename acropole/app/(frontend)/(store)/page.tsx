import HeroSlider from "@/components/home/HeroSlider";
import CategorySlider from "@/components/home/CategorySlider";
import Banners from "@/components/home/Banners";
import ProductTabs from "@/components/home/ProductTabs";
import BestSells from "@/components/home/BestSells";
import DealsSection from "@/components/home/DealsSection";
import BottomColumns from "@/components/home/BottomColumns";
import Newsletter from "@/components/home/Newsletter";
import FeatureIcons from "@/components/home/FeatureIcons";

export default function HomePage() {
  return (
    <main className="main">
      {/* 1. Le grand Slider du haut */}
      <HeroSlider />

      {/* 2. Le carrousel des catégories */}
      <CategorySlider />

      {/* 3. Les 3 bannières de promo */}
      <Banners />

      {/* 4. Les onglets "Popular Products" */}
      <ProductTabs />

      {/* 5. Le slider "Daily Best Sells" */}
      <BestSells />

      {/* 6. Les comptes à rebours "Deals of the Day" */}
      <DealsSection />

      {/* 7. Les 4 colonnes (Top Selling, Trending...) */}
      <BottomColumns />

      {/* 8. La bannière Newsletter */}
      <Newsletter />

      {/* 9. Les icônes de service (Livraison, retours...) */}
      <FeatureIcons />
    </main>
  );
}