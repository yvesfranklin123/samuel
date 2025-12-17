'use client';
import Link from 'next/link';
import { IoHeartOutline, IoShuffle, IoEyeOutline, IoCartOutline } from "react-icons/io5";

// Données fictives (On peut en mettre plus pour remplir la grille)
const products = [
    { id: 1, name: "Seeds of Change Organic Quinoa", img1: "product-1-1.jpg", img2: "product-1-2.jpg", cat: "Snack", price: 28.85, oldPrice: 32.8, badge: "Hot", badgeColor: "hot" },
    { id: 2, name: "All Natural Italian-Style Chicken", img1: "product-2-1.jpg", img2: "product-2-2.jpg", cat: "Hodo Foods", price: 52.85, oldPrice: 55.8, badge: "Sale", badgeColor: "sale" },
    { id: 3, name: "Angie’s Boomchickapop Sweet", img1: "product-3-1.jpg", img2: "product-3-2.jpg", cat: "Snack", price: 48.85, oldPrice: 52.8, badge: "New", badgeColor: "new" },
    { id: 4, name: "Foster Farms Takeout Crispy", img1: "product-4-1.jpg", img2: "product-4-2.jpg", cat: "Vegetables", price: 17.85, oldPrice: 19.8, badge: "-14%", badgeColor: "best" },
    { id: 5, name: "Blue Diamond Almonds Lightly", img1: "product-5-1.jpg", img2: "product-5-2.jpg", cat: "Pet Foods", price: 23.85, oldPrice: 25.8, badge: "-14%", badgeColor: "best" },
    { id: 6, name: "Chobani Complete Vanilla Greek", img1: "product-6-1.jpg", img2: "product-6-2.jpg", cat: "Hodo Foods", price: 54.85, oldPrice: 55.8, badge: "Sale", badgeColor: "sale" },
    { id: 7, name: "Canada Dry Ginger Ale", img1: "product-7-1.jpg", img2: "product-7-2.jpg", cat: "Meats", price: 32.85, oldPrice: 33.8, badge: "Hot", badgeColor: "hot" },
    { id: 8, name: "Encore Seafoods Stuffed Alaskan", img1: "product-8-1.jpg", img2: "product-8-2.jpg", cat: "Snack", price: 35.85, oldPrice: 37.8, badge: "Sale", badgeColor: "sale" },
    { id: 9, name: "Gorton’s Beer Battered Fish", img1: "product-9-1.jpg", img2: "product-9-2.jpg", cat: "Coffes", price: 23.85, oldPrice: 25.8, badge: "Hot", badgeColor: "hot" },
    { id: 10, name: "Haagen-Dazs Caramel Cone", img1: "product-10-1.jpg", img2: "product-10-2.jpg", cat: "Cream", price: 22.85, oldPrice: 24.8, badge: "New", badgeColor: "new" },
];

export default function TrendingProducts6() {
    return (
        <section className="bg-grey-1 section-padding pt-100 pb-80 mb-80">
            <div className="container">
                <h1 className="mb-80 text-center" data-aos="fade-up">Trending items</h1>
                <div className="row product-grid">
                    {products.map((product, i) => (
                        <div className="col-lg-1-5 col-md-4 col-12 col-sm-6" key={product.id} data-aos="fade-up" data-aos-delay={i * 50}>
                            <div className="product-cart-wrap mb-30">
                                <div className="product-img-action-wrap">
                                    <div className="product-img product-img-zoom">
                                        <Link href={`/shop/product/${product.id}`}>
                                            <img className="default-img" src={`/assets/imgs/shop/${product.img1}`} alt="" />
                                            <img className="hover-img" src={`/assets/imgs/shop/${product.img2}`} alt="" />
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
                                        <span className="font-small text-muted">By <Link href="/vendor">NestFood</Link></span>
                                    </div>
                                    <div className="product-card-bottom">
                                        <div className="product-price">
                                            <span>${product.price}</span>
                                            <span className="old-price">${product.oldPrice}</span>
                                        </div>
                                        <div className="add-cart">
                                            <button className="add flex items-center gap-1"><IoCartOutline /> Add</button>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}