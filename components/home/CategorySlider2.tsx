'use client';

import { useEffect, useState } from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation, Autoplay } from 'swiper/modules';
import Link from 'next/link';
import { ShopService } from '@/services/shop.service';
import 'swiper/css';
import 'swiper/css/navigation';

const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000';

export default function CategorySlider2() {
    const [categories, setCategories] = useState<any[]>([]);
    const [loading, setLoading] = useState(true);

    // Helper pour nettoyer l'URL de l'image
    const getImgUrl = (url: string) => {
        if (!url) return "/assets/imgs/theme/icons/category-1.svg";
        if (url.startsWith('http') || url.startsWith('data:')) return url;
        // Nettoyage des slashs
        return `${API_BASE_URL}/${url.replace(/\\/g, '/').replace('~', '').replace(/^\//, '')}`;
    };

    useEffect(() => {
        const fetchCategories = async () => {
            try {
                const data = await ShopService.getCategories();
                const list = Array.isArray(data) ? data : (data.data || []);
                setCategories(list);
            } catch (error) {
                console.error("Erreur slider catégories:", error);
            } finally {
                setLoading(false);
            }
        };
        fetchCategories();
    }, []);

    // Couleurs de fond pour le style du thème (rotation)
    const bgColors = ["bg-9", "bg-10", "bg-11", "bg-12", "bg-13", "bg-14", "bg-15"];

    if (loading) return null; // Ou un loader squelette

    return (
        <section className="popular-categories section-padding" data-aos="fade-up" data-aos-delay="200">
            <div className="container">
                <div className="section-title">
                    <div className="title">
                        <h3>Acheter par Catégorie</h3>
                    </div>
                    <div className="slider-arrow slider-arrow-2 flex-right carausel-10-columns-arrow" id="carausel-10-columns-arrows"></div>
                </div>
                
                <div className="carausel-10-columns-cover position-relative">
                    <Swiper
                        modules={[Navigation, Autoplay]}
                        spaceBetween={20}
                        slidesPerView={6}
                        navigation={{
                            nextEl: '.slider-arrow .slider-btn-next',
                            prevEl: '.slider-arrow .slider-btn-prev',
                        }}
                        autoplay={{ delay: 5000, disableOnInteraction: false }}
                        loop={categories.length > 5} // Loop seulement si assez d'éléments
                        breakpoints={{
                            320: { slidesPerView: 2, spaceBetween: 10 },
                            576: { slidesPerView: 3, spaceBetween: 15 },
                            768: { slidesPerView: 4, spaceBetween: 20 },
                            992: { slidesPerView: 5, spaceBetween: 20 },
                            1200: { slidesPerView: 6, spaceBetween: 20 },
                        }}
                        className="carausel-10-columns"
                    >
                        {categories.map((cat, i) => {
                            // On assigne une couleur de fond basée sur l'index
                            const bgClass = bgColors[i % bgColors.length];
                            const imgUrl = getImgUrl(cat.pictureUrl || cat.imageUrl);

                            return (
                                <SwiperSlide key={cat.id || i}>
                                    <div className={`card-2 ${bgClass} wow animate__animated animate__fadeInUp`} data-wow-delay={`${i * 0.1}s`}>
                                        <figure className="img-hover-scale overflow-hidden">
                                            <Link href={`/shop?category=${cat.id}`}>
                                                <img 
                                                    src={imgUrl} 
                                                    alt={cat.name} 
                                                    style={{width:'60px', height:'60px', objectFit:'contain'}}
                                                />
                                            </Link>
                                        </figure>
                                        <h6>
                                            <Link href={`/shop?category=${cat.id}`}>{cat.name}</Link>
                                        </h6>
                                        <span>{cat.productCount || 0} articles</span>
                                    </div>
                                </SwiperSlide>
                            );
                        })}
                    </Swiper>
                </div>
            </div>
        </section>
    );
}