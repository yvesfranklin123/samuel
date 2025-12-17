'use client';
import { useState } from 'react';
import Link from 'next/link';
import { IoHeartOutline, IoShuffleOutline, IoCartOutline } from "react-icons/io5";

// Pour simplifier, on passe des props pour contrôler l'affichage (sidebar ou non)
// Mais ici, ce composant représente juste le BLOC "Product Detail" + "Tabs"
export default function ProductDetails() {
    const [quantity, setQuantity] = useState(1);

    return (
        <div className="product-detail accordion-detail">
            <div className="row mb-50 mt-30">
                {/* Galerie Images (Gauche) */}
                <div className="col-md-6 col-sm-12 col-xs-12 mb-md-0 mb-sm-5">
                    <div className="detail-gallery">
                        <span className="zoom-icon"><i className="fi-rs-search"></i></span>
                        <div className="product-image-slider">
                            <figure className="border-radius-10">
                                <img src="/assets/imgs/shop/product-16-2.jpg" alt="product image" />
                            </figure>
                            {/* ... Autres images slider ... */}
                        </div>
                        <div className="slider-nav-thumbnails">
                            <div><img src="/assets/imgs/shop/thumbnail-3.jpg" alt="product image" /></div>
                            <div><img src="/assets/imgs/shop/thumbnail-4.jpg" alt="product image" /></div>
                            {/* ... Autres thumbnails ... */}
                        </div>
                    </div>
                </div>

                {/* Infos Produit (Droite) */}
                <div className="col-md-6 col-sm-12 col-xs-12">
                    <div className="detail-info pr-30 pl-30">
                        <span className="stock-status out-stock"> Sale Off </span>
                        <h2 className="title-detail">Seeds of Change Organic Quinoa, Brown</h2>
                        <div className="product-detail-rating">
                            <div className="product-rate-cover text-end">
                                <div className="product-rate d-inline-block">
                                    <div className="product-rating" style={{width: '90%'}}></div>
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
                                <a href="#" className="qty-down" onClick={(e) => {e.preventDefault(); if(quantity > 1) setQuantity(quantity - 1)}}><i className="fi-rs-angle-small-down"></i></a>
                                <input type="text" name="quantity" className="qty-val" value={quantity} readOnly />
                                <a href="#" className="qty-up" onClick={(e) => {e.preventDefault(); setQuantity(quantity + 1)}}><i className="fi-rs-angle-small-up"></i></a>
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

            {/* Onglets (Description, Reviews...) */}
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
                            <a className="nav-link" id="Vendor-info-tab" data-bs-toggle="tab" href="#Vendor-info">Vendor</a>
                        </li>
                        <li className="nav-item">
                            <a className="nav-link" id="Reviews-tab" data-bs-toggle="tab" href="#Reviews">Reviews (3)</a>
                        </li>
                    </ul>
                    <div className="tab-content shop_info_tab entry-main-content">
                        <div className="tab-pane fade show active" id="Description">
                            <div className="">
                                <p>Uninhibited carnally hired played in whimpered dear gorilla koala depending and much yikes off far quetzal goodness and from for grimaced goodness unaccountably and meadowlark near unblushingly crucial scallop tightly neurotic hungrily some and dear furiously this apart.</p>
                                {/* ... Texte long ... */}
                                <h4 className="mt-30">Packaging & Delivery</h4>
                                <hr className="wp-block-separator is-style-wide" />
                                <p>Less lion goodness that euphemistically robin expeditiously bluebird smugly scratched...</p>
                            </div>
                        </div>
                        {/* ... Autres tabs (simplifiés pour l'exemple) ... */}
                        <div className="tab-pane fade" id="Reviews">
                             {/* ... Contenu reviews ... */}
                             <p>Reviews content here...</p>
                        </div>
                    </div>
                </div>
            </div>
            
            {/* Produits liés */}
            <div className="row mt-60">
                <div className="col-12">
                    <h2 className="section-title style-1 mb-30">Related products</h2>
                </div>
                <div className="col-12">
                    <div className="row related-products">
                        <div className="col-lg-3 col-md-4 col-12 col-sm-6">
                            <div className="product-cart-wrap hover-up">
                                <div className="product-img-action-wrap">
                                    <div className="product-img product-img-zoom">
                                        <a href="/shop/product/1" tabIndex={0}>
                                            <img className="default-img" src="/assets/imgs/shop/product-2-1.jpg" alt="" />
                                            <img className="hover-img" src="/assets/imgs/shop/product-2-2.jpg" alt="" />
                                        </a>
                                    </div>
                                    {/* ... Actions ... */}
                                </div>
                                <div className="product-content-wrap">
                                    <h2><a href="/shop/product/1" tabIndex={0}>Ulstra Bass Headphone</a></h2>
                                    <div className="product-price">
                                        <span>$238.85 </span>
                                        <span className="old-price">$245.8</span>
                                    </div>
                                </div>
                            </div>
                        </div>
                         {/* ... Autres produits liés ... */}
                    </div>
                </div>
            </div>
        </div>
    );
}