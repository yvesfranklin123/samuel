import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/elements/Breadcrumb";
import Newsletter from "@/components/home/Newsletter";
import ShopSidebar from "@/components/shop/ShopSidebar";
import ProductList from "@/components/shop/ProductList";
import { IoApps, IoAppsOutline } from "react-icons/io5";
import FeatureIcons from "@/components/home/FeatureIcons";

export const metadata: Metadata = {
  title: "Nest - Shop List Right",
  description: "Shop list layout with right sidebar",
};

export default function ShopListRight() {
  return (
    <main className="main">
      <Breadcrumb parent="Shop" sub="Snack" />

      <div className="container mb-30">
        <div className="row">
            
            {/* Colonne Principale (Gauche - ordre naturel) */}
            <div className="col-lg-4-5">
                
                {/* En-tête de la boutique */}
                <div className="shop-product-fillter">
                    <div className="totall-product">
                        <p>We found <strong className="text-brand">29</strong> items for you!</p>
                    </div>
                    <div className="sort-by-product-area">
                        <div className="sort-by-cover mr-10">
                            <div className="sort-by-product-wrap">
                                <div className="sort-by">
                                    <span><IoApps className="mr-5"/>Show:</span>
                                </div>
                                <div className="sort-by-dropdown-wrap">
                                    <span> 50 <i className="fi-rs-angle-small-down"></i></span>
                                </div>
                            </div>
                            <div className="sort-by-dropdown">
                                <ul>
                                    <li><Link className="active" href="#">50</Link></li>
                                    <li><Link href="#">100</Link></li>
                                    <li><Link href="#">150</Link></li>
                                    <li><Link href="#">200</Link></li>
                                    <li><Link href="#">All</Link></li>
                                </ul>
                            </div>
                        </div>
                        <div className="sort-by-cover">
                            <div className="sort-by-product-wrap">
                                <div className="sort-by">
                                    <span><IoAppsOutline className="mr-5"/>Sort by:</span>
                                </div>
                                <div className="sort-by-dropdown-wrap">
                                    <span> Featured <i className="fi-rs-angle-small-down"></i></span>
                                </div>
                            </div>
                            <div className="sort-by-dropdown">
                                <ul>
                                    <li><Link className="active" href="#">Featured</Link></li>
                                    <li><Link href="#">Price: Low to High</Link></li>
                                    <li><Link href="#">Price: High to Low</Link></li>
                                    <li><Link href="#">Release Date</Link></li>
                                    <li><Link href="#">Avg. Rating</Link></li>
                                </ul>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Liste Produits */}
                <ProductList />

                {/* Pagination */}
                <div className="pagination-area mt-20 mb-20">
                    <nav aria-label="Page navigation example">
                        <ul className="pagination justify-content-start">
                            <li className="page-item">
                                <Link className="page-link" href="#"><i className="fi-rs-arrow-small-left"></i></Link>
                            </li>
                            <li className="page-item"><Link className="page-link" href="#">1</Link></li>
                            <li className="page-item active"><Link className="page-link" href="#">2</Link></li>
                            <li className="page-item"><Link className="page-link" href="#">3</Link></li>
                            <li className="page-item"><Link className="page-link dot" href="#">...</Link></li>
                            <li className="page-item"><Link className="page-link" href="#">6</Link></li>
                            <li className="page-item">
                                <Link className="page-link" href="#"><i className="fi-rs-arrow-small-right"></i></Link>
                            </li>
                        </ul>
                    </nav>
                </div>

                {/* Section Deals */}
                <section className="section-padding pb-5">
                    <div className="section-title">
                        <h3 className="">Deals Of The Day</h3>
                        <Link className="show-all" href="/shop/list-right">
                            All Deals
                            <i className="fi-rs-angle-right"></i>
                        </Link>
                    </div>
                </section>

            </div>

            {/* Sidebar (Droite - ordre naturel) */}
            <div className="col-lg-1-5 primary-sidebar sticky-sidebar">
                <ShopSidebar />
            </div>

        </div>
      </div>

      <Newsletter />
      <FeatureIcons />
    </main>
  );
}