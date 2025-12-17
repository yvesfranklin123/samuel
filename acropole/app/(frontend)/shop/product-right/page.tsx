import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/elements/Breadcrumb";
import Newsletter from "@/components/home/Newsletter";
import ProductImageSlider from "@/components/shop/ProductImageSlider";
import FeatureIcons from "@/components/home/FeatureIcons";
import ShopSidebar from "@/components/shop/ShopSidebar";
import { IoHeartOutline, IoShuffleOutline, IoCartOutline } from "react-icons/io5";

export const metadata: Metadata = {
  title: "Nest - Product Right Sidebar",
  description: "Product details with right sidebar and zoom",
};

export default function ShopProductRight() {
  return (
    <main className="main">
      <Breadcrumb parent="Shop" sub="Product Right Sidebar" />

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
                    <div className="tab-style3">
                      <ul className="nav nav-tabs text-uppercase">
                        <li className="nav-item">
                          <a className="nav-link active" id="Description-tab" data-bs-toggle="tab" href="#Description">Description</a>
                        </li>
                        <li className="nav-item">
                          <a className="nav-link" id="Additional-info-tab" data-bs-toggle="tab" href="#Additional-info">Additional info</a>
                        </li>
                        <li className="nav-item">
                          <a className="nav-link" id="Reviews-tab" data-bs-toggle="tab" href="#Reviews">Reviews (3)</a>
                        </li>
                      </ul>
                      <div className="tab-content shop_info_tab entry-main-content">
                        <div className="tab-pane fade show active" id="Description">
                          <div className="">
                            <p>Uninhibited carnally hired played in whimpered dear gorilla koala depending and much yikes off far quetzal goodness...</p>
                            <p>Spluttered narrowly yikes left moth in yikes bowed this that grizzly much hello on spoon-fed that alas rethought...</p>
                            <ul className="product-more-infor mt-30">
                                <li><span>Type Of Packing</span> Bottle</li>
                                <li><span>Color</span> Green, Pink, Powder Blue, Purple</li>
                                <li><span>Quantity Per Case</span> 100ml</li>
                                <li><span>Ethyl Alcohol</span> 70%</li>
                                <li><span>Piece In One</span> Carton</li>
                            </ul>
                            <hr className="wp-block-separator is-style-dots" />
                            <p>Laconic overheard dear woodchuck wow this outrageously taut beaver hey hello far meadowlark...</p>
                            <h4 className="mt-30">Packaging & Delivery</h4>
                            <hr className="wp-block-separator is-style-wide" />
                            <p>Less lion goodness that euphemistically robin expeditiously bluebird smugly scratched...</p>
                            <p>Scallop or far crud plain remarkably far by thus far iguana lewd precociously and...</p>
                          </div>
                        </div>
                        {/* Les autres tabs peuvent être ajoutés ici si nécessaire */}
                        <div className="tab-pane fade" id="Reviews">
                           {/* Contenu des reviews */}
                           <div className="comments-area">
                                <div className="row">
                                    <div className="col-lg-8">
                                        <h4 className="mb-30">Customer questions & answers</h4>
                                        <div className="comment-list">
                                            {/* Exemple de commentaire */}
                                            <div className="single-comment justify-content-between d-flex mb-30">
                                                <div className="user justify-content-between d-flex">
                                                    <div className="thumb text-center">
                                                        <img src="/assets/imgs/blog/author-2.png" alt="" />
                                                        <a href="#" className="font-heading text-brand">Sienna</a>
                                                    </div>
                                                    <div className="desc">
                                                        <div className="d-flex justify-content-between mb-10">
                                                            <div className="d-flex align-items-center">
                                                                <span className="font-xs text-muted">December 4, 2025 at 3:12 pm </span>
                                                            </div>
                                                            <div className="product-rate d-inline-block">
                                                                <div className="product-rating" style={{width: '100%'}}></div>
                                                            </div>
                                                        </div>
                                                        <p className="mb-10">Lorem ipsum dolor sit amet, consectetur adipisicing elit. Delectus, suscipit...</p>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                    <div className="col-lg-4">
                                        <h4 className="mb-30">Customer reviews</h4>
                                        <div className="d-flex mb-30">
                                            <div className="product-rate d-inline-block mr-15">
                                                <div className="product-rating" style={{width: '90%'}}></div>
                                            </div>
                                            <h6>4.8 out of 5</h6>
                                        </div>
                                        {/* Progress bars... */}
                                        <div className="progress">
                                            <span>5 star</span>
                                            <div className="progress-bar" role="progressbar" style={{width: '50%'}}>50%</div>
                                        </div>
                                    </div>
                                </div>
                           </div>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Produits Liés */}
                  <div className="row mt-60">
                    <div className="col-12">
                      <h2 className="section-title style-1 mb-30">Related products</h2>
                    </div>
                    <div className="col-12">
                      <div className="row related-products">
                        {/* Produit 1 */}
                        <div className="col-lg-3 col-md-4 col-12 col-sm-6">
                          <div className="product-cart-wrap hover-up">
                            <div className="product-img-action-wrap">
                              <div className="product-img product-img-zoom">
                                <Link href="/shop/product/1">
                                  <img className="default-img" src="/assets/imgs/shop/product-2-1.jpg" alt="" />
                                  <img className="hover-img" src="/assets/imgs/shop/product-2-2.jpg" alt="" />
                                </Link>
                              </div>
                              {/* ... actions ... */}
                            </div>
                            <div className="product-content-wrap">
                              <h2><Link href="/shop/product/1">Ulstra Bass Headphone</Link></h2>
                              <div className="product-price">
                                <span>$238.85 </span>
                                <span className="old-price">$245.8</span>
                              </div>
                            </div>
                          </div>
                        </div>
                        {/* Ajoutez les autres produits ici */}
                      </div>
                    </div>
                  </div>

                </div>
              </div>

              {/* === SIDEBAR (Droite) === */}
              <div className="col-xl-3 primary-sidebar sticky-sidebar mt-30">
                
                {/* Widget Delivery */}
                <div className="sidebar-widget widget-delivery mb-30 bg-grey-9 box-shadow-none">
                    <h5 className="section-title style-3 mb-20">Delivery</h5>
                    <ul>
                        <li>
                            <i className="fi fi-rs-marker mr-10 text-brand"></i>
                            <span>
                                5171 W Campbell Ave <br />
                                undefined Kent, Utah 53127 <br />United States
                            </span>
                            <a href="#" className="change float-end">Change</a>
                        </li>
                        <li className="hr"><span></span></li>
                    </ul>
                    <h5 className="section-title style-3 mb-20">Return & Warranty</h5>
                    <ul>
                        <li>
                            <i className="fi fi-rs-shield-check mr-10 text-brand"></i>
                            <span> 100% Authentic </span>
                        </li>
                        <li>
                            <i className="fi fi-rs-time-forward-ten mr-10 text-brand"></i>
                            <span> 10 Days Return </span>
                        </li>
                        <li>
                            <i className="fi fi-rs-diploma mr-10 text-brand"></i>
                            <span> 12 Months Warranty </span>
                        </li>
                    </ul>
                </div>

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

                {/* On inclut aussi la sidebar standard en dessous si besoin */}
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