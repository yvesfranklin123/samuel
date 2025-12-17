import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/elements/Breadcrumb";
import Newsletter from "@/components/home/Newsletter";
import FeatureIcons from "@/components/home/FeatureIcons";
import ProductImageSlider from "@/components/shop/ProductImageSlider";
import ShopSidebar from "@/components/shop/ShopSidebar";
import { IoHeartOutline, IoShuffleOutline, IoCartOutline } from "react-icons/io5";

export const metadata: Metadata = {
  title: "Nest - Product Vendor Info",
  description: "Product details with vendor information",
};

export default function ShopProductVendor() {
  return (
    <main className="main">
      <Breadcrumb parent="Shop" sub="Product Vendor" />

      <div className="container mb-30">
        <div className="row">
          <div className="col-xl-11 col-lg-12 m-auto">
            <div className="row">
              
              {/* === COLONNE PRINCIPALE (Produit) === */}
              <div className="col-xl-9">
                <div className="product-detail accordion-detail">
                  
                  {/* Partie Haute : Image + Info */}
                  <div className="row mb-50 mt-30">
                    
                    {/* Slider avec Zoom */}
                    <div className="col-md-6 col-sm-12 col-xs-12 mb-md-0 mb-sm-5">
                      <ProductImageSlider />
                    </div>

                    {/* Détails Texte */}
                    <div className="col-md-6 col-sm-12 col-xs-12">
                      <div className="detail-info pr-30 pl-30">
                        <span className="stock-status out-stock"> Sale Off </span>
                        <h2 className="title-detail">Seeds of Change Organic Quinoa, Brown</h2>
                        
                        <div className="product-detail-rating">
                          <div className="product-rate-cover text-end">
                            <div className="product-rate d-inline-block">
                              <div className="product-rating" style={{ width: "90%" }}></div>
                            </div>
                            <span className="font-small ml-5 text-muted"> (32 reviews)</span>
                          </div>
                        </div>

                        <div className="clearfix product-price-cover">
                          <div className="product-price primary-color float-left">
                            <span className="current-price text-brand">$38</span>
                            <span>
                              <span className="save-price font-md color3 ml-15">26% Off</span>
                              <span className="old-price font-md ml-15">$52</span>
                            </span>
                          </div>
                        </div>

                        <div className="short-desc mb-30">
                          <p className="font-lg">Lorem ipsum dolor, sit amet consectetur adipisicing elit. Aliquam rem officia, corrupti reiciendis minima nisi modi, quasi, odio minus dolore impedit fuga eum eligendi.</p>
                        </div>

                        <div className="attr-detail attr-size mb-30">
                          <strong className="mr-10">Size / Weight: </strong>
                          <ul className="list-filter size-filter font-small">
                            <li><a href="#">50g</a></li>
                            <li className="active"><a href="#">60g</a></li>
                            <li><a href="#">80g</a></li>
                            <li><a href="#">100g</a></li>
                            <li><a href="#">150g</a></li>
                          </ul>
                        </div>

                        <div className="detail-extralink mb-50">
                          <div className="detail-qty border radius">
                            <a href="#" className="qty-down"><i className="fi-rs-angle-small-down"></i></a>
                            <input type="text" name="quantity" className="qty-val" defaultValue="1" min="1" />
                            <a href="#" className="qty-up"><i className="fi-rs-angle-small-up"></i></a>
                          </div>
                          <div className="product-extra-link2">
                            <button type="submit" className="button button-add-to-cart"><IoCartOutline className="mr-5"/>Add to cart</button>
                            <a aria-label="Add To Wishlist" className="action-btn hover-up" href="/shop/wishlist"><IoHeartOutline /></a>
                            <a aria-label="Compare" className="action-btn hover-up" href="/shop/compare"><IoShuffleOutline /></a>
                          </div>
                        </div>

                        <div className="font-xs">
                          <ul className="mr-50 float-start">
                            <li className="mb-5">Type: <span className="text-brand">Organic</span></li>
                            <li className="mb-5">MFG:<span className="text-brand"> Jun 4.2025</span></li>
                            <li>LIFE: <span className="text-brand">70 days</span></li>
                          </ul>
                          <ul className="float-start">
                            <li className="mb-5">SKU: <a href="#">FWM15VKT</a></li>
                            <li className="mb-5">Tags: <a href="#" rel="tag">Snack</a>, <a href="#" rel="tag">Organic</a>, <a href="#" rel="tag">Brown</a></li>
                            <li>Stock:<span className="in-stock text-brand ml-5">8 Items In Stock</span></li>
                          </ul>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Partie Basse : Onglets & Infos */}
                  <div className="product-info">
                     <p>Product Description Tabs Here...</p>
                  </div>

                </div>
              </div>

              {/* === SIDEBAR (Droite) === */}
              <div className="col-xl-3 primary-sidebar sticky-sidebar mt-30">
                
                {/* Widget Vendor */}
                <div className="sidebar-widget widget-vendor mb-30 bg-grey-9 box-shadow-none">
                    <h5 className="section-title style-3 mb-20">Vendor</h5>
                    <div className="vendor-logo d-flex mb-30">
                        <img src="/assets/imgs/vendor/vendor-18.svg" alt="" />
                        <div className="vendor-name ml-15">
                            <h6><Link href="/vendor/details">Noodles Co.</Link></h6>
                            <div className="product-rate-cover text-end">
                                <div className="product-rate d-inline-block">
                                    <div className="product-rating" style={{width: '90%'}}></div>
                                </div>
                                <span className="font-small ml-5 text-muted"> (32 reviews)</span>
                            </div>
                        </div>
                    </div>
                    <ul className="contact-infor">
                        <li><img src="/assets/imgs/theme/icons/icon-location.svg" alt="" /><strong>Address: </strong> <span>5171 W Campbell Ave...</span></li>
                        <li><img src="/assets/imgs/theme/icons/icon-contact.svg" alt="" /><strong>Contact Seller:</strong><span>(+91) - 540-025-553</span></li>
                        <li className="hr"><span></span></li>
                    </ul>
                    <div className="d-flex justify-content-between">
                        <div><p className="text-brand font-xs">Rating</p><h4 className="mb-0">92%</h4></div>
                        <div><p className="text-brand font-xs">Ship on time</p><h4 className="mb-0">100%</h4></div>
                        <div><p className="text-brand font-xs">Chat response</p><h4 className="mb-0">89%</h4></div>
                    </div>
                    <ul><li className="hr"><span></span></li></ul>
                    <p>Become a Vendor? <Link href="/register"> Register now</Link></p>
                </div>

                {/* Sidebar Standard */}
                <ShopSidebar />
              </div>

            </div>
          </div>
        </div>
      </div>

      <Newsletter />
      <FeatureIcons />
    </main>
  );
}