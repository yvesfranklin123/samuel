import type { Metadata } from "next";
import Breadcrumb from "@/components/elements/Breadcrumb";
import AboutWelcome from "@/components/about/AboutWelcome";
import AboutServices from "@/components/about/AboutServices";
import AboutPerformance from "@/components/about/AboutPerformance";
import AboutStats from "@/components/about/AboutStats";
import AboutTeam from "@/components/about/AboutTeam";
import Newsletter from "@/components/home/Newsletter";
import FeatureIcons from "@/components/home/FeatureIcons";

export const metadata: Metadata = {
  title: "Nest - About Us",
  description: "About our company",
};

export default function About() {
  return (
    <main className="main pages">
      {/* 1. Breadcrumb */}
      <Breadcrumb parent="Pages" sub="About us" />

      {/* 2. Contenu Page */}
      <div className="page-content pt-50">
        <div className="container">
          <div className="row">
            <div className="col-xl-10 col-lg-12 m-auto">
              
              <AboutWelcome />
              
              <AboutServices />
              
              <AboutPerformance />
              
            </div>
          </div>
        </div>

        {/* 3. Stats (Container séparé dans le composant) */}
        <AboutStats />

        {/* 4. Team (Retour dans le container principal) */}
        <div className="container">
            <AboutTeam />
        </div>
      </div>

      {/* 5. Newsletter */}
      <Newsletter />
      <FeatureIcons />
    </main>
  );
}