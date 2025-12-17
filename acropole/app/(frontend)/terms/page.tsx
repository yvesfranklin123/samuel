import type { Metadata } from "next";
import Breadcrumb from "@/components/elements/Breadcrumb";
import TermsContent from "@/components/pages/TermsContent";
import SearchWidget from "@/components/elements/SearchWidget";
import HomeSidebar from "@/components/home/HomeSidebar";
import Newsletter from "@/components/home/Newsletter";

export const metadata: Metadata = {
  title: "Nest - Terms of Service",
  description: "Read our terms and conditions",
};

export default function Terms() {
  return (
    <main className="main pages">
      {/* 1. Fil d'Ariane */}
      <Breadcrumb parent="Pages" sub="Terms of Service" />

      <div className="page-content pt-50">
        <div className="container">
            <div className="row">
                <div className="col-xl-10 col-lg-12 m-auto">
                    <div className="row">
                        
                        {/* --- CONTENU PRINCIPAL (GAUCHE) --- */}
                        <div className="col-lg-9">
                            <div className="single-page pr-30 mb-lg-0 mb-sm-5">
                                <div className="single-header style-2">
                                    <h2>Terms of Service</h2>
                                    <div className="entry-meta meta-1 meta-3 font-xs mt-15 mb-15">
                                        <span className="post-by">By <a href="#">Jonh</a></span>
                                        <span className="post-on has-dot">9 April 2020</span>
                                        <span className="time-reading has-dot">8 mins read</span>
                                        <span className="hit-count has-dot">29k Views</span>
                                    </div>
                                </div>
                                
                                {/* Contenu texte */}
                                <TermsContent />
                                
                            </div>
                        </div>

                        {/* --- SIDEBAR (DROITE) --- */}
                        <div className="col-lg-3 primary-sidebar sticky-sidebar">
                            <div className="widget-area">
                                <SearchWidget />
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
    </main>
  );
}