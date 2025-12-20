'use client';

import { useState } from "react";
import { useBasket } from "@/contexts/BasketContext"; // Import

interface Props {
    product: any;
}

const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000';

export default function ProductDetails({ product }: Props) {
    const [quantity, setQuantity] = useState(1);
    const { addToBasket } = useBasket(); // Hook

    const getImgUrl = (p: any) => {
        let url = p.imageUrls?.[0] || p.imageUrl || p.images?.[0];
        if (!url) return "/assets/imgs/shop/product-1-1.jpg";
        if (typeof url === 'object') url = url.url;
        if (url.startsWith('http')) return url;
        return `${API_BASE_URL}/${url.replace(/\\/g, '/').replace('~', '').replace(/^\//, '')}`;
    };

    const imgUrl = getImgUrl(product);
    const inStock = product.stockQuantity > 0;

    return (
        <div className="product-detail accordion-detail">
            <div className="row mb-50">
                <div className="col-md-6 col-sm-12 col-xs-12">
                    <div className="detail-gallery">
                        <span className="zoom-icon"><i className="fi-rs-search"></i></span>
                        <div className="product-image-slider">
                            <figure className="border-radius-10">
                                <img src={imgUrl} alt="product image" style={{width:'100%', borderRadius:'15px'}} />
                            </figure>
                        </div>
                    </div>
                </div>
                
                <div className="col-md-6 col-sm-12 col-xs-12">
                    <div className="detail-info">
                        <h2 className="title-detail">{product.name}</h2>
                        <div className="product-detail-rating">
                            <div className="pro-details-brand">
                                <span> Catégorie: <a href="#">{product.category?.name || product.categoryName || 'Non classé'}</a></span>
                            </div>
                        </div>
                        
                        <div className="clearfix product-price-cover">
                            <div className="product-price primary-color float-left">
                                <span className="current-price text-brand">{product.price} FCFA</span>
                                {product.oldPrice && (
                                    <span>
                                        <span className="save-price font-md color3 ml-15">Promo</span>
                                        <span className="old-price font-md ml-15">{product.oldPrice} FCFA</span>
                                    </span>
                                )}
                            </div>
                        </div>
                        
                        <div className="bt-1 border-color-1 mt-15 mb-15"></div>
                        
                        <div className="short-desc mb-30">
                            <p>{product.shortDescription || product.description || "Aucune description disponible pour ce produit."}</p>
                        </div>
                        
                        {/* ... (Infos garantie, etc.) ... */}
                        
                        <div className="bt-1 border-color-1 mt-30 mb-30"></div>
                        
                        <div className="detail-extralink">
                            <div className="detail-qty border radius">
                                <a className="qty-down" onClick={() => quantity > 1 && setQuantity(quantity - 1)}><i className="fi-rs-angle-small-down"></i></a>
                                <span className="qty-val">{quantity}</span>
                                <a className="qty-up" onClick={() => setQuantity(quantity + 1)}><i className="fi-rs-angle-small-up"></i></a>
                            </div>
                            
                            <div className="product-extra-link2">
                                {/* BOUTON AJOUTER AU PANIER */}
                                <button 
                                    type="button" 
                                    className={`button button-add-to-cart ${!inStock ? 'btn-secondary' : ''}`} 
                                    disabled={!inStock}
                                    onClick={() => addToBasket(product, quantity)}
                                >
                                    {inStock ? 'Ajouter au panier' : 'Rupture de stock'}
                                </button>
                            </div>
                        </div>
                        
                        <ul className="product-meta font-xs color-grey mt-50">
                            <li className="mb-5">SKU: <a href="#">{product.sku || 'N/A'}</a></li>
                            <li className="mb-5">Tags: <a href="#">Boutique</a>, <a href="#">Acropole</a></li>
                            <li>Disponibilité:<span className={`in-stock ${inStock ? 'text-success' : 'text-danger'} ml-5`}>
                                {inStock ? `En stock (${product.stockQuantity})` : 'Rupture de stock'}
                            </span></li>
                        </ul>
                    </div>
                </div>
            </div>
        </div>
    );
}