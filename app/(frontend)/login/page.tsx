import type { Metadata } from "next";
import Breadcrumb from "@/components/elements/Breadcrumb";
import Newsletter from "@/components/home/Newsletter";
import LoginForm from "@/components/auth/LoginForm";
import FeatureIcons from "@/components/home/FeatureIcons";

export const metadata: Metadata = {
  title: "Connexion",
  description: "Connectez-vous à votre compte Acropole",
};

export default function Login() {
  return (
    <main className="main pages">
      {/* 1. Fil d'Ariane traduit en Français */}
      <Breadcrumb parent="Pages" sub="Mon Compte" />

      {/* On retire les paddings pt-150/pb-150 du parent ici 
         car le LoginForm gère déjà sa propre hauteur (minHeight: 100vh)
         pour que l'image occupe tout l'espace.
      */}
      <div className="page-content">
        <div className="container-fluid p-0"> 
            <div className="row g-0">
                <div className="col-12">
                    {/* Le composant LoginForm contient déjà la structure 
                       col-lg-6 (image) et col-lg-6 (formulaire).
                    */}
                    <LoginForm />
                </div>
            </div>
        </div>
      </div>

      {/* 3. Pied de page (Newsletter et Icônes) */}
      <div style={{ height: '50px' }}></div>
      <Newsletter />
      <FeatureIcons />
    </main>
  );
}