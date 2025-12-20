'use client';
import { useState } from 'react';
import Link from 'next/link';
import { IoFilter, IoChevronDown, IoChevronUp } from "react-icons/io5";

export default function ShopFilters() {
    const [isOpen, setIsOpen] = useState(false);

    return (
        <div className="col-lg-12">
            <a 
                className="shop-filter-toogle" 
                href="#!" 
                onClick={(e) => { e.preventDefault(); setIsOpen(!isOpen); }}
                style={{ display: 'inline-flex', alignItems: 'center', gap: '5px' }}
            >
                <span className="fi-rs-filter mr-5"><IoFilter /></span>
                Filters
                {isOpen ? <IoChevronUp /> : <IoChevronDown />}
            </a>
            
            {isOpen && (
                <div className="shop-product-fillter-header" style={{ display: 'block', marginTop: '20px' }}>
                    <div className="row">
                        
                        {/* 1. Filtre Catégories */}
                        <div className="col-xl-3 col-lg-6 col-md-6 mb-lg-0 mb-md-2 mb-sm-2">
                            <div className="card">
                                <h5 className="mb-30">By Categories</h5>
                                <div className="categories-dropdown-wrap font-heading">
                                    <ul>
                                        <li>
                                            <Link href="/shop">
                                                <img src="/assets/imgs/theme/icons/category-1.svg" alt="" />Milks and Dairies
                                            </Link>
                                        </li>
                                        <li>
                                            <Link href="/shop">
                                                <img src="/assets/imgs/theme/icons/category-2.svg" alt="" />Clothing & beauty
                                            </Link>
                                        </li>
                                        <li>
                                            <Link href="/shop">
                                                <img src="/assets/imgs/theme/icons/category-3.svg" alt="" />Pet Foods & Toy
                                            </Link>
                                        </li>
                                        <li className="mb-0">
                                            <Link href="/shop">
                                                <img src="/assets/imgs/theme/icons/category-4.svg" alt="" />Baking material
                                            </Link>
                                        </li>
                                    </ul>
                                </div>
                            </div>
                        </div>

                        {/* 2. Filtre Vendeurs */}
                        <div className="col-xl-3 col-lg-6 col-md-6 mb-lg-0 mb-md-2 mb-sm-2">
                            <div className="card">
                                <h5 className="mb-30">By Vendors</h5>
                                <div className="d-flex">
                                    <div className="custome-checkbox mr-80">
                                        <div className="form-check">
                                            <input className="form-check-input" type="checkbox" id="vendor1" />
                                            <label className="form-check-label" htmlFor="vendor1"><span>Aldi</span></label>
                                        </div>
                                        <div className="form-check">
                                            <input className="form-check-input" type="checkbox" id="vendor2" />
                                            <label className="form-check-label" htmlFor="vendor2"><span>Adidas</span></label>
                                        </div>
                                        <div className="form-check">
                                            <input className="form-check-input" type="checkbox" id="vendor3" />
                                            <label className="form-check-label" htmlFor="vendor3"><span>Burbe</span></label>
                                        </div>
                                        <div className="form-check">
                                            <input className="form-check-input" type="checkbox" id="vendor4" />
                                            <label className="form-check-label" htmlFor="vendor4"><span>Chanel</span></label>
                                        </div>
                                    </div>
                                    <div className="custome-checkbox">
                                        <div className="form-check">
                                            <input className="form-check-input" type="checkbox" id="vendor5" />
                                            <label className="form-check-label" htmlFor="vendor5"><span>Harris</span></label>
                                        </div>
                                        <div className="form-check">
                                            <input className="form-check-input" type="checkbox" id="vendor6" />
                                            <label className="form-check-label" htmlFor="vendor6"><span>Costco</span></label>
                                        </div>
                                        <div className="form-check">
                                            <input className="form-check-input" type="checkbox" id="vendor7" />
                                            <label className="form-check-label" htmlFor="vendor7"><span>Targets</span></label>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* 3. Filtre Tags */}
                        <div className="col-xl-3 col-lg-6 col-md-6 mb-lg-0 mb-md-2 mb-sm-2">
                            <div className="card">
                                <h5 className="mb-30">By Tags</h5>
                                <div className="sidebar-widget widget-tags">
                                    <ul className="tags-list">
                                        <li className="hover-up">
                                            <Link href="/blog"><i className="fi-rs-cross mr-10"></i>Milk</Link>
                                        </li>
                                        <li className="hover-up">
                                            <Link href="/blog"><i className="fi-rs-cross mr-10"></i>Broccoli</Link>
                                        </li>
                                        <li className="hover-up">
                                            <Link href="/blog"><i className="fi-rs-cross mr-10"></i>Smoothie</Link>
                                        </li>
                                        <li className="hover-up">
                                            <Link href="/blog"><i className="fi-rs-cross mr-10"></i>Fruit</Link>
                                        </li>
                                        <li className="hover-up mr-0">
                                            <Link href="/blog"><i className="fi-rs-cross mr-10"></i>Salad</Link>
                                        </li>
                                    </ul>
                                </div>
                            </div>
                        </div>

                        {/* 4. Filtre Prix */}
                        <div className="col-xl-3 col-lg-6 col-md-6 mb-lg-0 mb-md-5 mb-sm-5">
                            <div className="card">
                                <h5 className="mb-10">By Price</h5>
                                <div className="sidebar-widget price_range range">
                                    <div className="price-filter mb-20">
                                        <div className="price-filter-inner">
                                            <div className="d-flex justify-content-between">
                                                <div className="caption">From: <strong className="text-brand">$0</strong></div>
                                                <div className="caption">To: <strong className="text-brand">$100+</strong></div>
                                            </div>
                                        </div>
                                    </div>
                                    <div className="custome-checkbox">
                                        <div className="form-check">
                                            <input className="form-check-input" type="checkbox" id="priceCheck1" />
                                            <label className="form-check-label" htmlFor="priceCheck1"><span>$0.00 - $20.00</span></label>
                                        </div>
                                        <div className="form-check">
                                            <input className="form-check-input" type="checkbox" id="priceCheck2" />
                                            <label className="form-check-label" htmlFor="priceCheck2"><span>$20.00 - $40.00</span></label>
                                        </div>
                                        <div className="form-check">
                                            <input className="form-check-input" type="checkbox" id="priceCheck3" />
                                            <label className="form-check-label" htmlFor="priceCheck3"><span>$40.00 - $60.00</span></label>
                                        </div>
                                        <div className="form-check">
                                            <input className="form-check-input" type="checkbox" id="priceCheck4" />
                                            <label className="form-check-label" htmlFor="priceCheck4"><span>Over $100.00</span></label>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>

                    </div>
                </div>
            )}
        </div>
    );
}