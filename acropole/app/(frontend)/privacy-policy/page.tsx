import type { Metadata } from "next";
import Breadcrumb from "@/components/elements/Breadcrumb";
import PrivacyContent from "@/components/pages/PrivacyContent";
import SearchWidget from "@/components/elements/SearchWidget";
import HomeSidebar from "@/components/home/HomeSidebar"; // On réutilise la sidebar existante (Categories, Trending...)

export const metadata: Metadata = {
  title: "Nest - Privacy Policy",
  description: "Our privacy policy terms",
};

export default function PrivacyPolicy() {
  return (
    <main className="main pages">
      {/* 1. Fil d'Ariane */}
      <Breadcrumb parent="Pages" sub="Privacy Policy" />

      <div className="page-content pt-50">
        <div className="container">
            <div className="row">
                <div className="col-xl-10 col-lg-12 m-auto">
                    <div className="row">
                        
                        {/* --- CONTENU PRINCIPAL (GAUCHE) --- */}
                        <div className="col-lg-9">
                            <div className="single-page pr-30 mb-lg-0 mb-sm-5">
                                <div className="single-header style-2">
                                    <h2>Privacy Policy</h2>
                                    <div className="entry-meta meta-1 meta-3 font-xs mt-15 mb-15">
                                        <span className="post-by">By <a href="#">Jonh</a></span>
                                        <span className="post-on has-dot">9 April 2020</span>
                                        <span className="time-reading has-dot">8 mins read</span>
                                        <span className="hit-count has-dot">29k Views</span>
                                    </div>
                                </div>
                                
                                {/* Contenu du texte */}
                                <PrivacyContent />
                                
                            </div>
                        </div>

                        {/* --- SIDEBAR (DROITE) --- */}
                        <div className="col-lg-3 primary-sidebar sticky-sidebar">
                            <div className="widget-area">
                                
                                {/* Widget Recherche */}
                                <SearchWidget />

                                {/* On réutilise HomeSidebar pour les catégories et produits tendances */}
                                <HomeSidebar />

                            </div>
                        </div>

                    </div>
                </div>
            </div>
        </div>
      </div>
    </main>
  );
}