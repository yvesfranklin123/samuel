import type { Metadata } from "next";
import Breadcrumb from "@/components/elements/Breadcrumb";
import Newsletter from "@/components/home/Newsletter";
import CompareTable from "@/components/shop/CompareTable";
import FeatureIcons from "@/components/home/FeatureIcons";

export const metadata: Metadata = {
  title: "Nest - Compare Products",
  description: "Compare products side by side",
};

export default function Compare() {
  return (
    <main className="main">
      {/* 1. Fil d'Ariane */}
      <Breadcrumb parent="Shop" sub="Compare" />

      <div className="container mb-80 mt-50">
        <div className="row">
            <div className="col-xl-10 col-lg-12 m-auto">
                
                {/* 2. En-tête de page */}
                <h1 className="heading-2 mb-10">Products Compare</h1>
                <h6 className="text-body mb-40">There are <span className="text-brand">3</span> products to compare</h6>
                
                {/* 3. Tableau de comparaison */}
                <CompareTable />

            </div>
        </div>
      </div>

      <Newsletter />
      <FeatureIcons />
    </main>
  );
}