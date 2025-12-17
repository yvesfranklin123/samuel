import type { Metadata } from "next";
import Link from 'next/link';

// Composants spécifiques Home 5
import HeroSlider5 from "@/components/home/HeroSlider5";
import Home5CategoryDropdown from "@/components/home/Home5CategoryDropdown";
import FourBanners from "@/components/home/FourBanners";

// Composants réutilisables
import CategorySlider from "@/components/home/CategorySlider"; // Slider 10 colonnes
import Banners from "@/components/home/Banners"; // Bannières classiques (1, 2, 3)
import ProductTabs from "@/components/home/ProductTabs";
import BestSells from "@/components/home/BestSells";
import FeatureIcons from "@/components/home/FeatureIcons";
import Newsletter from "@/components/home/Newsletter";
import DealsSection from "@/components/home/DealsSection";
import BottomColumns from "@/components/home/BottomColumns";
import CategorySlider5 from "@/components/home/CategorySlider5";

export const metadata: Metadata = {
  title: "Nest - Home 5",
  description: "Homepage variation 5",
};

export default function Home5() {
  return (
    <main className="main">
      
      {/* 1. HERO SECTION COMPLEXE (3 COLONNES) */}
      <section className="home-slider position-relative mb-30">
        <div className="container">
            <div className="row">
                
                {/* A. MENU GAUCHE (2 colonnes) */}
                <div className="col-lg-2 d-none d-lg-flex">
                    <Home5CategoryDropdown />
                </div>

                {/* B. SLIDER CENTRAL (7 colonnes) */}
                <div className="col-lg-7">
                    <HeroSlider5 />
                </div>

                {/* C. BANNIÈRES DROITE (3 colonnes) */}
                <div className="col-lg-3">
                    <div className="row">
                        <div className="col-md-6 col-lg-12">
                            <div className="banner-img style-4 mt-30">
                                <img src="/assets/imgs/banner/banner-14.png" alt="" style={{width: '100%', height:'auto'}} />
                                <div className="banner-text">
                                    <h4 className="mb-30">Everyday Fresh &amp; <br />Clean with Our<br />Products</h4>
                                    <Link href="/shop" className="btn btn-xs mb-50">Shop Now <i className="fi-rs-arrow-small-right"></i></Link>
                                </div>
                            </div>
                        </div>
                        <div className="col-md-6 col-lg-12">
                            <div className="banner-img style-5 mt-5 mt-md-30">
                                <img src="/assets/imgs/banner/banner-15.png" alt="" style={{width: '100%', height:'auto'}} />
                                <div className="banner-text">
                                    <h5 className="mb-20">The best Organic <br />Products Online</h5>
                                    <Link href="/shop" className="btn btn-xs">Shop Now <i className="fi-rs-arrow-small-right"></i></Link>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

            </div>
        </div>
      </section>

      {/* 2. CATÉGORIES (Slider 10 colonnes) */}
      <CategorySlider5 />

      {/* 3. BANNIÈRES CLASSIQUES (1, 2, 3) */}
      <Banners />

      {/* 4. PRODUITS POPULAIRES */}
      <ProductTabs />

      {/* 5. NOUVEAU : 4 BANNIÈRES */}
      <FourBanners />

      {/* 6. MEILLEURES VENTES (Best Sells) */}
      <BestSells />
        <DealsSection />
      
        <BottomColumns />

      {/* 7. NEWSLETTER */}
      <Newsletter />

      {/* 8. ICONES (En bas sur Home 5) */}
      <FeatureIcons />

    </main>
  );
}