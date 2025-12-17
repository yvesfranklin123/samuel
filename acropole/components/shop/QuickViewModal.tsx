'use client';
import { useState } from 'react';
import Link from 'next/link';

// Ce composant doit idéalement être contrôlé par un Context/Redux.
// Pour l'instant, il est présent mais fermé.
export default function QuickViewModal() {
    const [isOpen, setIsOpen] = useState(false); // Mettre à true pour tester le design

    if (!isOpen) return null;

    return (
        <div className="modal fade show custom-modal" style={{ display: 'block', paddingRight: '17px', backgroundColor: 'rgba(0,0,0,0.5)' }}>
            <div className="modal-dialog">
                <div className="modal-content">
                    <button type="button" className="btn-close" onClick={() => setIsOpen(false)}></button>
                    <div className="modal-body">
                        <div className="row">
                            <div className="col-md-6 col-sm-12 col-xs-12 mb-md-0 mb-sm-5">
                                <div className="detail-gallery">
                                    {/* Image du produit */}
                                    <div className="product-image-slider">
                                        <img src="/assets/imgs/shop/product-16-2.jpg" alt="product image" />
                                    </div>
                                </div>
                            </div>
                            <div className="col-md-6 col-sm-12 col-xs-12">
                                <div className="detail-info pr-30 pl-30">
                                    <span className="stock-status out-stock"> Sale Off </span>
                                    <h3 className="title-detail"><Link href="/shop/product/1" className="text-heading">Seeds of Change Organic Quinoa, Brown</Link></h3>
                                    <div className="product-detail-rating">
                                        <div className="product-rate-cover text-end">
                                            <div className="product-rate d-inline-block">
                                                <div className="product-rating" style={{width: "90%"}}></div>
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
                                    <div className="detail-extralink mb-30">
                                        <div className="detail-qty border radius">
                                            <a href="#" className="qty-down"><i className="fi-rs-angle-small-down"></i></a>
                                            <input type="text" name="quantity" className="qty-val" value="1" readOnly />
                                            <a href="#" className="qty-up"><i className="fi-rs-angle-small-up"></i></a>
                                        </div>
                                        <div className="product-extra-link2">
                                            <button type="submit" className="button button-add-to-cart"><i className="fi-rs-shopping-cart"></i>Add to cart</button>
                                        </div>
                                    </div>
                                    <div className="font-xs">
                                        <ul>
                                            <li className="mb-5">Vendor: <span className="text-brand">Nest</span></li>
                                            <li className="mb-5">MFG:<span className="text-brand"> Jun 4.2024</span></li>
                                        </ul>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}