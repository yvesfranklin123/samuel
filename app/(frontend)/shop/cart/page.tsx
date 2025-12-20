'use client';

import Link from "next/link";
import { IoTrashOutline } from "react-icons/io5";
import Breadcrumb from "@/components/elements/Breadcrumb";
import Newsletter from "@/components/home/Newsletter";
import CartTable from "@/components/shop/CartTable";
import CartTotals from "@/components/shop/CartTotals";
import FeatureIcons from "@/components/home/FeatureIcons";
import AuthGuard from "@/components/auth/AuthGuard";
import { useBasket } from "@/contexts/BasketContext";

// Composant interne pour le contenu
const CartContent = () => {
    const { basketItems, clearCart } = useBasket();

    return (
        <div className="container mb-80 mt-50">
            <div className="row">
                <div className="col-lg-8 mb-40">
                    <h1 className="heading-2 mb-10">Votre Panier</h1>
                    <div className="d-flex justify-content-between">
                        <h6 className="text-body">Il y a <span className="text-brand">{basketItems.length}</span> produits dans votre panier</h6>
                        <h6 className="text-body">
                            <button 
                                onClick={clearCart} 
                                className="text-muted btn-reset d-flex align-items-center" 
                                style={{background:'none', border:'none', cursor:'pointer'}}
                            >
                                <IoTrashOutline className="mr-5"/>Vider le panier
                            </button>
                        </h6>
                    </div>
                </div>
            </div>
            
            <div className="row">
                {/* Colonne Gauche : Tableau uniquement (Calculateur retiré) */}
                <div className="col-lg-8">
                    <CartTable />
                </div>

                {/* Colonne Droite : Total */}
                <div className="col-lg-4">
                    <CartTotals />
                </div>
            </div>
        </div>
    );
};

export default function Cart() {
  return (
    <AuthGuard>
      <main className="main">
        <Breadcrumb parent="Boutique" sub="Panier" />
        <CartContent />
        <Newsletter />
        <FeatureIcons />
      </main>
    </AuthGuard>
  );
}