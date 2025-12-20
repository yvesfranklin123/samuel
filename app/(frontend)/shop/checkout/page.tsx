'use client';

import Breadcrumb from "@/components/elements/Breadcrumb";
import Newsletter from "@/components/home/Newsletter";
import CheckoutLoginCoupon from "@/components/shop/CheckoutLoginCoupon";
import CheckoutBillingDetails from "@/components/shop/CheckoutBillingDetails";
import CheckoutOrderSummary from "@/components/shop/CheckoutOrderSummary";
import FeatureIcons from "@/components/home/FeatureIcons";
import AuthGuard from "@/components/auth/AuthGuard";
import { useBasket } from "@/contexts/BasketContext";

// Composant interne pour le contenu (nécessaire pour utiliser le hook useBasket)
function CheckoutContent() {
    const { basketItems } = useBasket();

    return (
        <div className="container mb-80 mt-50">
            <div className="row">
                <div className="col-lg-8 mb-40">
                    <h1 className="heading-2 mb-10">Caisse</h1>
                    <div className="d-flex justify-content-between">
                        <h6 className="text-body">Il y a <span className="text-brand">{basketItems.length}</span> produits dans votre panier</h6>
                    </div>
                </div>
            </div>
            
            <div className="row">
                {/* Colonne Gauche (Formulaire) */}
                <div className="col-lg-7">
                    <CheckoutLoginCoupon />
                    <CheckoutBillingDetails />
                </div>

                {/* Colonne Droite (Résumé Commande) */}
                <div className="col-lg-5">
                    <CheckoutOrderSummary />
                </div>
            </div>
        </div>
    );
}

export default function Checkout() {
  return (
    <AuthGuard>
      <main className="main">
        <Breadcrumb parent="Boutique" sub="Caisse" />
        <CheckoutContent />
        <Newsletter />
        <FeatureIcons />
      </main>
    </AuthGuard>
  );
}