'use client';
import Link from 'next/link';
import { IoHeartOutline, IoShuffleOutline, IoEyeOutline, IoCartOutline } from "react-icons/io5";

export default function ProductGridFull() {
    // Données fictives (à remplacer par vos données réelles ou API)
    const products = [
        { id: 1, name: "Seeds of Change Organic Quinoe Naturel", img: "product-1-1.jpg", imgHover: "product-1-2.jpg", price: 28.85, oldPrice: 32.8, category: "Snack", badge: "Hot", rating: 4.0 },
        { id: 2, name: "All Natural Italian-Style Chicken Meatballs", img: "product-2-1.jpg", imgHover: "product-2-2.jpg", price: 52.85, oldPrice: 55.8, category: "Hodo Foods", badge: "Sale", rating: 3.5 },
        { id: 3, name: "Angie’s Boomchickapop Sweet & Salty", img: "product-3-1.jpg", imgHover: "product-3-2.jpg", price: 48.85, oldPrice: 52.8, category: "Snack", badge: "New", rating: 4.0 },
        { id: 4, name: "Foster Farms Takeout Crispy Classic", img: "product-4-1.jpg", imgHover: "product-4-2.jpg", price: 17.85, oldPrice: 19.8, category: "Vegetables", badge: "", rating: 4.0 },
        { id: 5, name: "Blue Diamond Almonds Lightly Naturel", img: "product-5-1.jpg", imgHover: "product-5-2.jpg", price: 23.85, oldPrice: 25.8, category: "Pet Foods", badge: "-14%", rating: 4.0 },
        // ... Ajoutez d'autres produits pour remplir la grille
    ];

    return (
        <div className="row product-grid">
            {products.map((product) => (
                <div className="col-lg-1-5 col-md-4 col-12 col-sm-6" key={product.id}>
                    <div className="product-cart-wrap mb-30">
                        <div className="product-img-action-wrap">
                            <div className="product-img product-img-zoom">
                                <Link href={`/shop/product/${product.id}`}>
                                    <img className="default-img" src={`/assets/imgs/shop/${product.img}`} alt="" />
                                    <img className="hover-img" src={`/assets/imgs/shop/${product.imgHover}`} alt="" />
                                </Link>
                            </div>
                            <div className="product-action-1">
                                <Link aria-label="Add To Wishlist" className="action-btn" href="/shop/wishlist"><IoHeartOutline /></Link>
                                <Link aria-label="Compare" className="action-btn" href="/shop/compare"><IoShuffleOutline /></Link>
                                <Link aria-label="Quick view" className="action-btn" href="#" data-bs-toggle="modal" data-bs-target="#quickViewModal"><IoEyeOutline /></Link>
                            </div>
                            {product.badge && (
                                <div className="product-badges product-badges-position product-badges-mrg">
                                    <span className={product.badge.toLowerCase() === 'hot' ? 'hot' : product.badge === 'new' ? 'new' : 'sale'}>{product.badge}</span>
                                </div>
                            )}
                        </div>
                        <div className="product-content-wrap">
                            <div className="product-category">
                                <Link href="/shop">{product.category}</Link>
                            </div>
                            <h2><Link href={`/shop/product/${product.id}`}>{product.name}</Link></h2>
                            <div className="product-rate-cover">
                                <div className="product-rate d-inline-block">
                                    <div className="product-rating" style={{ width: `${product.rating * 20}%` }}></div>
                                </div>
                                <span className="font-small ml-5 text-muted"> ({product.rating})</span>
                            </div>
                            <div>
                                <span className="font-small text-muted">By <Link href="/vendors/1">NestFood</Link></span>
                            </div>
                            <div className="product-card-bottom">
                                <div className="product-price">
                                    <span>${product.price}</span>
                                    {product.oldPrice && <span className="old-price">${product.oldPrice}</span>}
                                </div>
                                <div className="add-cart">
                                    <Link className="add" href="/shop/cart"><IoCartOutline className="mr-5"/>Add </Link>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            ))}
        </div>
    );
}