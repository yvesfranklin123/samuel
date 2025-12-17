'use client';
import { useState } from 'react';
import Link from 'next/link';
import { IoHeartOutline, IoShuffle, IoEyeOutline, IoCartOutline } from "react-icons/io5";

// Données fictives pour la démo
const products = [
    { id: 1, name: "Seeds of Change Organic Quinoa", img1: "product-1-1.jpg", img2: "product-1-2.jpg", cat: "Snack", price: 28.85, oldPrice: 32.8, badge: "Hot", badgeColor: "hot" },
    { id: 2, name: "All Natural Italian-Style Chicken", img1: "product-2-1.jpg", img2: "product-2-2.jpg", cat: "Meats", price: 52.85, oldPrice: 55.8, badge: "Sale", badgeColor: "sale" },
    { id: 3, name: "Angie’s Boomchickapop Sweet & Salty", img1: "product-3-1.jpg", img2: "product-3-2.jpg", cat: "Snack", price: 48.85, oldPrice: 52.8, badge: "New", badgeColor: "new" },
    { id: 4, name: "Foster Farms Takeout Crispy Wings", img1: "product-4-1.jpg", img2: "product-4-2.jpg", cat: "Pet Foods", price: 17.85, oldPrice: 19.8, badge: "-14%", badgeColor: "best" },
    { id: 5, name: "Blue Diamond Almonds Lightly Salted", img1: "product-5-1.jpg", img2: "product-5-2.jpg", cat: "Pet Foods", price: 23.85, oldPrice: 25.8, badge: "-14%", badgeColor: "sale" },
    { id: 6, name: "Chobani Complete Vanilla Greek", img1: "product-6-1.jpg", img2: "product-6-2.jpg", cat: "Hodo Foods", price: 54.85, oldPrice: 55.8, badge: "Hot", badgeColor: "hot" },
    { id: 7, name: "Canada Dry Ginger Ale – 2 L Bottle", img1: "product-7-1.jpg", img2: "product-7-2.jpg", cat: "Meats", price: 32.85, oldPrice: 33.8, badge: "Sale", badgeColor: "best" },
    { id: 8, name: "Encore Seafoods Stuffed Alaskan", img1: "product-8-1.jpg", img2: "product-8-2.jpg", cat: "Snack", price: 35.85, oldPrice: 37.8, badge: "New", badgeColor: "new" },
    { id: 9, name: "Gorton’s Beer Battered Fish Fillets", img1: "product-9-1.jpg", img2: "product-9-2.jpg", cat: "Coffes", price: 23.85, oldPrice: 25.8, badge: "Hot", badgeColor: "hot" },
    { id: 10, name: "Haagen-Dazs Caramel Cone Ice Cream", img1: "product-10-1.jpg", img2: "product-10-2.jpg", cat: "Cream", price: 22.85, oldPrice: 24.8, badge: "Hot", badgeColor: "hot" },
];

export default function ProductTabs() {
    const [activeTab, setActiveTab] = useState("All");

    return (
        <section className="product-tabs section-padding position-relative" data-aos="fade-up" data-aos-delay="0">
            <div className="container">
                <div className="section-title style-2">
                    <h3>Popular Products</h3>
                    <ul className="nav nav-tabs links">
                        {["All", "Milks & Dairies", "Coffees & Teas", "Pet Foods", "Meats", "Vegetables", "Fruits"].map(tab => (
                            <li className="nav-item" key={tab}>
                                <button 
                                    className={`nav-link ${activeTab === tab ? "active" : ""}`}
                                    onClick={() => setActiveTab(tab)}
                                >
                                    {tab}
                                </button>
                            </li>
                        ))}
                    </ul>
                </div>
                
                <div className="tab-content">
                    <div className="row product-grid-4">
                        {products.map((product, i) => (
                            <div 
                                className="col-lg-1-5 col-md-4 col-12 col-sm-6" 
                                key={product.id}
                                data-aos="fade-up" 
                                data-aos-delay={i * 50} // Délai progressif pour chaque carte
                            >
                                <div className="product-cart-wrap mb-30">
                                    <div className="product-img-action-wrap">
                                        <div className="product-img product-img-zoom">
                                            <Link href={`/shop/product/${product.id}`}>
                                                <img className="default-img" src={`/assets/imgs/shop/${product.img1}`} alt={product.name} />
                                                <img className="hover-img" src={`/assets/imgs/shop/${product.img2}`} alt={product.name} />
                                            </Link>
                                        </div>
                                        <div className="product-action-1">
                                            <button aria-label="Add To Wishlist" className="action-btn"><IoHeartOutline /></button>
                                            <button aria-label="Compare" className="action-btn"><IoShuffle /></button>
                                            <button aria-label="Quick view" className="action-btn"><IoEyeOutline /></button>
                                        </div>
                                        <div className="product-badges product-badges-position product-badges-mrg">
                                            <span className={product.badgeColor}>{product.badge}</span>
                                        </div>
                                    </div>
                                    <div className="product-content-wrap">
                                        <div className="product-category">
                                            <Link href="/shop">{product.cat}</Link>
                                        </div>
                                        <h2><Link href={`/shop/product/${product.id}`}>{product.name}</Link></h2>
                                        <div className="product-rate-cover">
                                            <div className="product-rate d-inline-block">
                                                <div className="product-rating" style={{ width: "90%" }}></div>
                                            </div>
                                            <span className="font-small ml-5 text-muted"> (4.0)</span>
                                        </div>
                                        <div>
                                            <span className="font-small text-muted">By <Link href="/vendor/nest">NestFood</Link></span>
                                        </div>
                                        <div className="product-card-bottom">
                                            <div className="product-price">
                                                <span>${product.price}</span>
                                                <span className="old-price">${product.oldPrice}</span>
                                            </div>
                                            <div className="add-cart">
                                                <button className="add flex items-center gap-1">
                                                    <IoCartOutline /> Add
                                                </button>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
}