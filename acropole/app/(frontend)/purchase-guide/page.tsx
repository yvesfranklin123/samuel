import type { Metadata } from "next";
import Breadcrumb from "@/components/elements/Breadcrumb";
import PurchaseGuideContent from "@/components/pages/PurchaseGuideContent";
import SearchWidget from "@/components/elements/SearchWidget";
import HomeSidebar from "@/components/home/HomeSidebar";
import Newsletter from "@/components/home/Newsletter";
import FeatureIcons from "@/components/home/FeatureIcons";

export const metadata: Metadata = {
  title: "Nest - Purchase Guide",
  description: "How to purchase on Nest",
};

export default function PurchaseGuide() {
  return (
    <main className="main pages">
      {/* 1. Fil d'Ariane */}
      <Breadcrumb parent="Pages" sub="Purchase Guide" />

      <div className="page-content pt-50">
        <div className="container">
            <div className="row">
                <div className="col-xl-10 col-lg-12 m-auto">
                    <div className="row">
                        
                        {/* --- CONTENU PRINCIPAL (GAUCHE) --- */}
                        <div className="col-lg-9">
                            <PurchaseGuideContent />
                        </div>

                        {/* --- SIDEBAR (DROITE) --- */}
                        <div className="col-lg-3 primary-sidebar sticky-sidebar">
                            <div className="widget-area">
                                
                                {/* Widget Recherche */}
                                <SearchWidget />

                                {/* Sidebar identique à la Home (Catégories, Trending...) */}
                                <HomeSidebar />

                            </div>
                        </div>

                    </div>
                </div>
            </div>
        </div>
      </div>

      {/* Newsletter */}
      <Newsletter />
      <FeatureIcons />
    </main>
  );
}