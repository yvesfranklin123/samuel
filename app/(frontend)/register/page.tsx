import type { Metadata } from "next";
import RegisterForm from "@/components/auth/RegisterForm";
// On garde Newsletter et FeatureIcons en bas si vous voulez, sinon on peut les retirer aussi.
import Newsletter from "@/components/home/Newsletter";
import FeatureIcons from "@/components/home/FeatureIcons";

export const metadata: Metadata = {
  title: "Register",
  description: "Create an account",
};

export default function Register() {
  return (
    <main className="main pages">
      {/* On retire le Breadcrumb car sur un design "Split Screen", 
          il est souvent plus joli d'avoir le formulaire directement.
      */}
      {/* Container FLUIDE (prend toute la largeur) et suppression des paddings (p-0) */}
      <div className="container-fluid p-0">
        <div className="row g-0" style={{ minHeight: '100vh' }}>
            
            {/* 1. COLONNE GAUCHE : IMAGE BACKGROUND */}
            <div 
                className="col-lg-6 d-none d-lg-block" 
                style={{
                    backgroundImage: 'url("/assets/imgs/banner/background-register.jpg")', // Vérifiez votre chemin !
                    backgroundSize: 'cover',
                    backgroundPosition: 'center',
                    backgroundRepeat: 'no-repeat',
                    minHeight: '100vh' // Force la hauteur
                }}
            >
                {/* On peut ajouter du texte par dessus l'image si besoin, sinon on laisse vide */}
            </div>

            {/* 2. COLONNE DROITE : FORMULAIRE */}
            <div className="col-lg-6 col-md-12">
                <div 
                    className="d-flex align-items-center justify-content-center h-100"
                    style={{ backgroundColor: '#fff', padding: '50px 20px' }}
                >
                    {/* Conteneur pour limiter la largeur du formulaire sur les grands écrans */}
                    <div style={{ maxWidth: '550px', width: '100%' }}>
                        <RegisterForm />
                    </div>
                </div>
            </div>

        </div>
      </div>

      {/* Footer elements (Optionnel : vous pouvez les garder ou les retirer) */}
      <div style={{ height: '50px' }}></div>
      <Newsletter />
      <FeatureIcons />
    </main>
  );
}