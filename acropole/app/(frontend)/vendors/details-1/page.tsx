import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/elements/Breadcrumb";
import Newsletter from "@/components/home/Newsletter";
import ProductGridFull from "@/components/shop/ProductGridFull";
import ShopSidebar from "@/components/shop/ShopSidebar";
import { IoSearchOutline, IoAppsOutline, IoFilterOutline } from "react-icons/io5";
import FeatureIcons from "@/components/home/FeatureIcons";

export const metadata: Metadata = {
  title: "Nest - Vendor Details 1",
  description: "Vendor store page style 1",
};

export default function VendorDetails1() {
  return (
    <main className="main">
      <Breadcrumb parent="Home" sub="Nest Food" />

      <div className="container mb-30">
        
        {/* Header Vendor Style 1 */}
        <div className="archive-header-3 mt-30 mb-80" style={{ backgroundImage: "url(/assets/imgs/vendor/vendor-header-bg.png)" }}>
            <div className="archive-header-3-inner">
                <div className="vendor-logo mr-50">
                    <img src="/assets/imgs/vendor/vendor-17.png" alt="" />
                </div>
                <div className="vendor-content">
                    <div className="product-category">
                        <span className="text-muted">Since 2012</span>
                    </div>
                    <h3 className="mb-5 text-white"><Link href="#" className="text-white">Nest Food.,Ltd</Link></h3>
                    <div className="product-rate-cover mb-15">
                        <div className="product-rate d-inline-block">
                            <div className="product-rating" style={{ width: "90%" }}></div>
                        </div>
                        <span className="font-small ml-5 text-muted"> (4.0)</span>
                    </div>
                    <div className="row">
                        <div className="col-lg-4">
                            <div className="vendor-des mb-15">
                                <p className="font-sm text-white">Got a smooth, buttery spread in your fridge? Chances are good that it's Good Chef. This brand made Lionto's list of the most popular grocery brands across the country.</p>
                            </div>
                        </div>
                        <div className="col-lg-3">
                            <div className="vendor-info text-white mb-15">
                                <ul className="font-sm">
                                    <li><img className="mr-5" src="/assets/imgs/theme/icons/icon-location.svg" alt="" /><strong>Address: </strong> <span>5171 W Campbell Ave undefined, Utah 53127 United States</span></li>
                                    <li><img className="mr-5" src="/assets/imgs/theme/icons/icon-contact.svg" alt="" /><strong>Call Us:</strong><span>(+91) - 540-025-124553</span></li>
                                </ul>
                            </div>
                        </div>
                        <div className="col-lg-4">
                            <div className="follow-social">
                                <h6 className="mb-15 text-white">Follow Us</h6>
                                <ul className="social-network">
                                    <li className="hover-up"><a href="#"><img src="/assets/imgs/theme/icons/social-tw.svg" alt="" /></a></li>
                                    <li className="hover-up"><a href="#"><img src="/assets/imgs/theme/icons/social-fb.svg" alt="" /></a></li>
                                    <li className="hover-up"><a href="#"><img src="/assets/imgs/theme/icons/social-insta.svg" alt="" /></a></li>
                                    <li className="hover-up"><a href="#"><img src="/assets/imgs/theme/icons/social-pin.svg" alt="" /></a></li>
                                </ul>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>

        <div className="row flex-row-reverse">
            <div className="col-lg-4-5">
                <div className="shop-product-fillter">
                    <div className="totall-product">
                        <p>We found <strong className="text-brand">29</strong> items for you!</p>
                    </div>
                    <div className="sort-by-product-area">
                        <div className="sort-by-cover mr-10">
                            <div className="sort-by-product-wrap">
                                <div className="sort-by"><span><IoAppsOutline className="mr-5"/>Show:</span></div>
                                <div className="sort-by-dropdown-wrap"><span> 50 <i className="fi-rs-angle-small-down"></i></span></div>
                            </div>
                        </div>
                        <div className="sort-by-cover">
                            <div className="sort-by-product-wrap">
                                <div className="sort-by"><span><IoFilterOutline className="mr-5"/>Sort by:</span></div>
                                <div className="sort-by-dropdown-wrap"><span> Featured <i className="fi-rs-angle-small-down"></i></span></div>
                            </div>
                        </div>
                    </div>
                </div>
                
                {/* Liste produits */}
                <ProductGridFull />

                <div className="pagination-area mt-20 mb-20">
                    <nav aria-label="Page navigation example">
                        <ul className="pagination justify-content-start">
                            <li className="page-item"><Link className="page-link" href="#"><i className="fi-rs-arrow-small-left"></i></Link></li>
                            <li className="page-item"><Link className="page-link" href="#">1</Link></li>
                            <li className="page-item active"><Link className="page-link" href="#">2</Link></li>
                            <li className="page-item"><Link className="page-link" href="#">3</Link></li>
                            <li className="page-item"><Link className="page-link dot" href="#">...</Link></li>
                            <li className="page-item"><Link className="page-link" href="#">6</Link></li>
                            <li className="page-item"><Link className="page-link" href="#"><i className="fi-rs-arrow-small-right"></i></Link></li>
                        </ul>
                    </nav>
                </div>
            </div>

            <div className="col-lg-1-5 primary-sidebar sticky-sidebar">
                <div className="banner-img mb-30">
                    <img src="/assets/imgs/banner/banner-10.jpg" alt="" />
                </div>
                <ShopSidebar />
            </div>
        </div>
      </div>
      <Newsletter />
      <FeatureIcons />
    </main>
  );
}