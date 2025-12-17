'use client';
import Link from 'next/link';
import { IoHeartOutline, IoShuffleOutline, IoEyeOutline, IoCartOutline } from "react-icons/io5";

export default function ProductList() {
    // Données fictives (à remplacer par vos données réelles)
    const products = [
        { 
            id: 1, 
            name: "Field Roast Chao Cheese Creamy Original", 
            img: "product-2-1.jpg", 
            imgHover: "product-2-2.jpg", 
            price: 238.85, 
            oldPrice: 245.8, 
            category: "Hodo Foods", 
            badge: "Hot", 
            rating: 4.0,
            desc: "Lorem ipsum dolor sit, amet consectetur adipisicing elit. Nam beatae consectetur, atque inventore aliquam adipisci perspiciatis nostrum qui consequatur praesentium?"
        },
        { 
            id: 2, 
            name: "Fresh Organic Mustard Leaves", 
            img: "product-3-1.jpg", 
            imgHover: "product-3-2.jpg", 
            price: 238.85, 
            oldPrice: 245.8, 
            category: "Hodo Foods", 
            badge: "Sale", 
            rating: 4.0,
            desc: "Lorem ipsum dolor sit, amet consectetur adipisicing elit. Nam beatae consectetur, atque inventore aliquam adipisci perspiciatis nostrum qui consequatur praesentium?"
        },
        { 
            id: 3, 
            name: "Organic Green Bell Pepper", 
            img: "product-4-1.jpg", 
            imgHover: "product-4-2.jpg", 
            price: 238.85, 
            oldPrice: 245.8, 
            category: "Hodo Foods", 
            badge: "New", 
            rating: 4.0,
            desc: "Lorem ipsum dolor sit, amet consectetur adipisicing elit. Nam beatae consectetur, atque inventore aliquam adipisci perspiciatis nostrum qui consequatur praesentium?"
        },
        { 
            id: 4, 
            name: "Angie’s Boomchickapop Sweet & Salty Kettle Corn", 
            img: "product-5-1.jpg", 
            imgHover: "product-5-2.jpg", 
            price: 238.85, 
            oldPrice: 245.8, 
            category: "Hodo Foods", 
            badge: "", 
            rating: 4.0,
            desc: "Lorem ipsum dolor sit, amet consectetur adipisicing elit. Nam beatae consectetur, atque inventore aliquam adipisci perspiciatis nostrum qui consequatur praesentium?"
        },
        { 
            id: 5, 
            name: "Foster Farms Takeout Crispy Classic Buffalo Wings", 
            img: "product-6-1.jpg", 
            imgHover: "product-6-2.jpg", 
            price: 238.85, 
            oldPrice: 245.8, 
            category: "Hodo Foods", 
            badge: "Best", 
            rating: 4.0,
            desc: "Lorem ipsum dolor sit, amet consectetur adipisicing elit. Nam beatae consectetur, atque inventore aliquam adipisci perspiciatis nostrum qui consequatur praesentium?"
        },
    ];

    return (
        <div className="product-list mb-50">
            {products.map((product) => (
                <div className="product-cart-wrap" key={product.id}>
                    <div className="product-img-action-wrap">
                        <div className="product-img product-img-zoom">
                            <div className="product-img-inner">
                                <Link href={`/shop/product/${product.id}`}>
                                    <img className="default-img" src={`/assets/imgs/shop/${product.img}`} alt="" />
                                    <img className="hover-img" src={`/assets/imgs/shop/${product.imgHover}`} alt="" />
                                </Link>
                            </div>
                        </div>
                        <div className="product-action-1">
                            <Link aria-label="Add To Wishlist" className="action-btn" href="/shop/wishlist"><IoHeartOutline /></Link>
                            <Link aria-label="Compare" className="action-btn" href="/shop/compare"><IoShuffleOutline /></Link>
                            <Link aria-label="Quick view" className="action-btn" href="#" data-bs-toggle="modal" data-bs-target="#quickViewModal"><IoEyeOutline /></Link>
                        </div>
                        {product.badge && (
                            <div className="product-badges product-badges-position product-badges-mrg">
                                <span className={product.badge.toLowerCase() === 'hot' ? 'hot' : product.badge.toLowerCase() === 'new' ? 'new' : product.badge.toLowerCase() === 'best' ? 'best' : 'sale'}>{product.badge}</span>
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
                            <span className="ml-30">500g</span>
                        </div>
                        <p className="mt-15 mb-15">{product.desc}</p>
                        <div className="product-price">
                            <span>${product.price} </span>
                            <span className="old-price">${product.oldPrice}</span>
                        </div>
                        <div className="mt-30 d-flex align-items-center">
                            <Link aria-label="Buy now" className="btn" href="/shop/cart"><IoCartOutline className="mr-5"/>Add to Cart</Link>
                            <Link href="/shop/compare" className="add-wishlish ml-30 text-body font-sm font-heading font-weight-bold"><IoShuffleOutline className="mr-5"/>Add Compare</Link>
                        </div>
                    </div>
                </div>
            ))}
        </div>
    );
}