'use client';
import Link from 'next/link';
import { useState, useEffect } from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation, Autoplay } from 'swiper/modules';
import { ShopService } from '@/services/shop.service'; // Import Service
import { Product } from '@/types/api'; // Import Type

import 'swiper/css';
import 'swiper/css/navigation';

export default function BestSells() {
    const [products, setProducts] = useState<Product[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchProducts = async () => {
            try {
                // On récupère les 10 premiers produits pour les "Best Sells"
                const data = await ShopService.getProductsPaginated(0, 10);
                setProducts(data.items || []);
            } catch (error) {
                console.error("Erreur BestSells:", error);
            } finally {
                setLoading(false);
            }
        };
        fetchProducts();
    }, []);

    if (loading) return <div className="container pt-50 pb-50 text-center">Chargement des meilleures ventes...</div>;

    return (
        <section className="section-padding pb-5">
            <div className="container">
                <div className="section-title" data-aos="fade-up" data-aos-delay="0">
                    <h3 className="">Daily Best Sells</h3>
                    <ul className="nav nav-tabs links">
                        <li className="nav-item"><button className="nav-link active">Featured</button></li>
                        <li className="nav-item"><button className="nav-link">Popular</button></li>
                        <li className="nav-item"><button className="nav-link">New added</button></li>
                    </ul>
                </div>

                <div className="row">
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
                                        loop={products.length > 4} // Loop seulement s'il y a assez de produits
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
                                                            <Link href={`/shop/product-right/${item.id}`}>
                                                                {/* Gestion Image 1 */}
                                                                <img 
                                                                    className="default-img" 
                                                                    src={item.imageUrls?.[0] || '/assets/imgs/shop/product-1-1.jpg'} 
                                                                    alt={item.name} 
                                                                />
                                                                {/* Gestion Image 2 (Hover) */}
                                                                <img 
                                                                    className="hover-img" 
                                                                    src={item.imageUrls?.[1] || item.imageUrls?.[0] || '/assets/imgs/shop/product-1-2.jpg'} 
                                                                    alt={item.name} 
                                                                />
                                                            </Link>
                                                        </div>
                                                        <div className="product-action-1">
                                                            <button aria-label="Quick view" className="action-btn small hover-up"><i className="fi-rs-eye"></i></button>
                                                            <button aria-label="Add To Wishlist" className="action-btn small hover-up"><i className="fi-rs-heart"></i></button>
                                                            <button aria-label="Compare" className="action-btn small hover-up"><i className="fi-rs-shuffle"></i></button>
                                                        </div>
                                                        <div className="product-badges product-badges-position product-badges-mrg">
                                                            {/* Logique Badge Simple : Si promo, on affiche "Sale", sinon "New" */}
                                                            {item.oldPrice && item.oldPrice > item.price ? (
                                                                <span className="sale">Sale</span>
                                                            ) : (
                                                                <span className="new">New</span>
                                                            )}
                                                        </div>
                                                    </div>
                                                    <div className="product-content-wrap">
                                                        <div className="product-category">
                                                            <Link href="/shop">{item.categoryName || 'Boutique'}</Link>
                                                        </div>
                                                        <h2><Link href={`/shop/product-right/${item.id}`}>{item.name}</Link></h2>
                                                        <div className="product-rate d-inline-block">
                                                            <div className="product-rating" style={{ width: "80%" }}></div>
                                                        </div>
                                                        <div className="product-price mt-10">
                                                            <span>${item.price} </span>
                                                            {item.oldPrice && <span className="old-price">${item.oldPrice}</span>}
                                                        </div>
                                                        <div className="sold mt-15 mb-15">
                                                            <div className="progress mb-5">
                                                                {/* Barre de progression fictive ou basée sur le stock */}
                                                                <div className="progress-bar" role="progressbar" style={{ width: `50%` }}></div>
                                                            </div>
                                                            <span className="font-xs text-heading"> Sold: 90/120</span>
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