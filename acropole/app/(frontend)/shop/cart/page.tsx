import type { Metadata } from "next";
import Link from "next/link";
import { IoTrashOutline } from "react-icons/io5";
import Breadcrumb from "@/components/elements/Breadcrumb";
import Newsletter from "@/components/home/Newsletter";
import CartTable from "@/components/shop/CartTable";
import CartTotals from "@/components/shop/CartTotals";
import ShippingCalculator from "@/components/shop/ShippingCalculator";
import FeatureIcons from "@/components/home/FeatureIcons";

export const metadata: Metadata = {
  title: "Nest - Shopping Cart",
  description: "View your shopping cart",
};

export default function Cart() {
  return (
    <main className="main">
      <Breadcrumb parent="Shop" sub="Cart" />

      <div className="container mb-80 mt-50">
        <div className="row">
            <div className="col-lg-8 mb-40">
                <h1 className="heading-2 mb-10">Your Cart</h1>
                <div className="d-flex justify-content-between">
                    <h6 className="text-body">There are <span className="text-brand">3</span> products in your cart</h6>
                    <h6 className="text-body">
                        <Link href="#" className="text-muted"><IoTrashOutline className="mr-5"/>Clear Cart</Link>
                    </h6>
                </div>
            </div>
        </div>
        
        <div className="row">
            
            {/* Colonne Gauche (Tableau + Calculateur) */}
            <div className="col-lg-8">
                <CartTable />
                <ShippingCalculator />
            </div>

            {/* Colonne Droite (Total) */}
            <div className="col-lg-4">
                <CartTotals />
            </div>

        </div>
      </div>

      <Newsletter />
      <FeatureIcons />
    </main>
  );
}