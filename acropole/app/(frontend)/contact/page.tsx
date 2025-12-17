import type { Metadata } from "next";
import Breadcrumb from "@/components/elements/Breadcrumb";
import Newsletter from "@/components/home/Newsletter";

// Import des composants Contact
import ContactIntro from "@/components/contact/ContactIntro";
import ContactMap from "@/components/contact/ContactMap";
import ContactLocations from "@/components/contact/ContactLocations";
import ContactForm from "@/components/contact/ContactForm";
import FeatureIcons from "@/components/home/FeatureIcons";

export const metadata: Metadata = {
  title: "Nest - Contact Us",
  description: "Contact information and location",
};

export default function Contact() {
  return (
    <main className="main pages">
      {/* 1. Fil d'Ariane */}
      <Breadcrumb parent="Pages" sub="Contact" />

      <div className="page-content pt-50">
        <div className="container">
            <div className="row">
                <div className="col-xl-10 col-lg-12 m-auto">
                    
                    {/* 2. Intro (How can we help) */}
                    <ContactIntro />
                    
                </div>
            </div>
        </div>

        {/* 3. Carte (Leaflet Map Container) */}
        <ContactMap />

        <div className="container">
            <div className="row">
                <div className="col-xl-10 col-lg-12 m-auto">
                    <section className="mb-50">
                        
                        {/* 4. Adresses (Office, Studio, Shop) */}
                        <ContactLocations />
                        
                        {/* 5. Formulaire */}
                        <ContactForm />

                    </section>
                </div>
            </div>
        </div>
      </div>

      {/* 6. Newsletter */}
      <Newsletter />
      <FeatureIcons />
    </main>
  );
}