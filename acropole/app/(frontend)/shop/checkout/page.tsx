import type { Metadata } from "next";
import Breadcrumb from "@/components/elements/Breadcrumb";
import Newsletter from "@/components/home/Newsletter";

// Import des nouveaux composants
import CheckoutLoginCoupon from "@/components/shop/CheckoutLoginCoupon";
import CheckoutBillingDetails from "@/components/shop/CheckoutBillingDetails";
import CheckoutOrderSummary from "@/components/shop/CheckoutOrderSummary";
import FeatureIcons from "@/components/home/FeatureIcons";

export const metadata: Metadata = {
  title: "Nest - Checkout",
  description: "Complete your order",
};

export default function Checkout() {
  return (
    <main className="main">
      <Breadcrumb parent="Shop" sub="Checkout" />

      <div className="container mb-80 mt-50">
        <div className="row">
            <div className="col-lg-8 mb-40">
                <h1 className="heading-2 mb-10">Checkout</h1>
                <div className="d-flex justify-content-between">
                    <h6 className="text-body">There are <span className="text-brand">3</span> products in your cart</h6>
                </div>
            </div>
        </div>
        
        <div className="row">
            
            {/* Colonne Gauche (Forms) */}
            <div className="col-lg-7">
                <CheckoutLoginCoupon />
                <CheckoutBillingDetails />
            </div>

            {/* Colonne Droite (Summary) */}
            <div className="col-lg-5">
                <CheckoutOrderSummary />
            </div>

        </div>
      </div>

      <Newsletter />
      <FeatureIcons />
    </main>
  );
}