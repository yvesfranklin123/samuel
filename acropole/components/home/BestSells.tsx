'use client';
import Link from 'next/link';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation, Autoplay } from 'swiper/modules';

// Import des styles Swiper
import 'swiper/css';
import 'swiper/css/navigation';

// Données fictives des produits
const products = [
    { id: 1, name: "Seeds of Change Organic Quinoa", img1: "product-1-1.jpg", img2: "product-1-2.jpg", cat: "Hodo Foods", price: 238.85, old: 245.8, sold: 90, total: 120, badge: "Save 15%", color: "hot" },
    { id: 2, name: "All Natural Italian-Style Chicken", img1: "product-2-1.jpg", img2: "product-2-2.jpg", cat: "Hodo Foods", price: 238.85, old: 245.8, sold: 40, total: 120, badge: "Save 35%", color: "new" },
    { id: 3, name: "Angie’s Boomchickapop Sweet", img1: "product-3-1.jpg", img2: "product-3-2.jpg", cat: "Hodo Foods", price: 238.85, old: 245.8, sold: 60, total: 120, badge: "Sale", color: "sale" },
    { id: 4, name: "Foster Farms Takeout Crispy", img1: "product-4-1.jpg", img2: "product-4-2.jpg", cat: "Hodo Foods", price: 238.85, old: 245.8, sold: 20, total: 120, badge: "Best Sale", color: "best" },
    { id: 5, name: "Blue Diamond Almonds Lightly", img1: "product-5-1.jpg", img2: "product-5-2.jpg", cat: "Hodo Foods", price: 238.85, old: 245.8, sold: 80, total: 120, badge: "Save 15%", color: "hot" },
];

export default function BestSells() {
    return (
        <section className="section-padding pb-5">
            <div className="container">
                {/* TITRE DE LA SECTION (Animation vers le haut) */}
                <div className="section-title" data-aos="fade-up" data-aos-delay="0">
                    <h3 className="">Daily Best Sells</h3>
                    <ul className="nav nav-tabs links">
                        <li className="nav-item"><button className="nav-link active">Featured</button></li>
                        <li className="nav-item"><button className="nav-link">Popular</button></li>
                        <li className="nav-item"><button className="nav-link">New added</button></li>
                    </ul>
                </div>

                <div className="row">
                    {/* BANNIÈRE GAUCHE (Animation venant de la gauche) */}
                    <div className="col-lg-3 d-none d-lg-flex" data-aos="fade-right" data-aos-delay="100">
                        <div className="banner-img style-2" style={{ backgroundImage: "url('/assets/imgs/banner/banner-4.png')" }}>
                            <div className="banner-text">
                                <h2 className="mb-100">Bring nature into your home</h2>
                                <Link href="/shop" className="btn btn-xs">
                                    Shop Now <i className="fi-rs-arrow-small-right"></i>
                                </Link>
                            </div>
                        </div>
                    </div>

                    {/* SLIDER PRODUITS (Animation venant de la droite) */}
                    <div className="col-lg-9 col-md-12" data-aos="fade-left" data-aos-delay="200">
                        <div className="tab-content">
                            <div className="tab-pane fade show active">
                                <div className="carausel-4-columns-cover arrow-center position-relative">
                                    <Swiper
                                        modules={[Navigation, Autoplay]}
                                        spaceBetween={20}
                                        slidesPerView={4}
                                        navigation={true}
                                        autoplay={{ delay: 3000, disableOnInteraction: false }}
                                        loop={true}
                                        breakpoints={{
                                            320: { slidesPerView: 1 },
                                            768: { slidesPerView: 2 },
                                            1024: { slidesPerView: 3 },
                                            1200: { slidesPerView: 4 },
                                        }}
                                        className="carausel-4-columns"
                                    >
                                        {products.map((item) => (
                                            <SwiperSlide key={item.id}>
                                                <div className="product-cart-wrap">
                                                    <div className="product-img-action-wrap">
                                                        <div className="product-img product-img-zoom">
                                                            <Link href={`/shop/product/${item.id}`}>
                                                                <img className="default-img" src={`/assets/imgs/shop/${item.img1}`} alt={item.name} />
                                                                <img className="hover-img" src={`/assets/imgs/shop/${item.img2}`} alt={item.name} />
                                                            </Link>
                                                        </div>
                                                        <div className="product-action-1">
                                                            <button aria-label="Quick view" className="action-btn small hover-up"><i className="fi-rs-eye"></i></button>
                                                            <button aria-label="Add To Wishlist" className="action-btn small hover-up"><i className="fi-rs-heart"></i></button>
                                                            <button aria-label="Compare" className="action-btn small hover-up"><i className="fi-rs-shuffle"></i></button>
                                                        </div>
                                                        <div className="product-badges product-badges-position product-badges-mrg">
                                                            <span className={item.color}>{item.badge}</span>
                                                        </div>
                                                    </div>
                                                    <div className="product-content-wrap">
                                                        <div className="product-category">
                                                            <Link href="/shop">{item.cat}</Link>
                                                        </div>
                                                        <h2><Link href={`/shop/product/${item.id}`}>{item.name}</Link></h2>
                                                        <div className="product-rate d-inline-block">
                                                            <div className="product-rating" style={{ width: "80%" }}></div>
                                                        </div>
                                                        <div className="product-price mt-10">
                                                            <span>${item.price} </span>
                                                            <span className="old-price">${item.old}</span>
                                                        </div>
                                                        <div className="sold mt-15 mb-15">
                                                            <div className="progress mb-5">
                                                                <div className="progress-bar" role="progressbar" style={{ width: `${(item.sold / item.total) * 100}%` }}></div>
                                                            </div>
                                                            <span className="font-xs text-heading"> Sold: {item.sold}/{item.total}</span>
                                                        </div>
                                                        <button className="btn w-100 hover-up">
                                                            <i className="fi-rs-shopping-cart mr-5"></i>Add To Cart
                                                        </button>
                                                    </div>
                                                </div>
                                            </SwiperSlide>
                                        ))}
                                    </Swiper>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}