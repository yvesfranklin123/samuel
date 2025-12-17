'use client';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation, Autoplay } from 'swiper/modules';
import Link from 'next/link';
import 'swiper/css';
import 'swiper/css/navigation';

// Données fictives
const categories = [
    { img: "category-1.svg", name: "Milks & Dairies", items: 30, bg: "bg-1" },
    { img: "category-2.svg", name: "Clothing", items: 35, bg: "bg-2" },
    { img: "category-3.svg", name: "Pet Foods", items: 42, bg: "bg-3" },
    { img: "category-4.svg", name: "Baking material", items: 68, bg: "bg-4" },
    { img: "category-5.svg", name: "Fresh Fruit", items: 87, bg: "bg-5" },
    { img: "category-1.svg", name: "Wines & Drinks", items: 25, bg: "bg-1" }, 
    { img: "category-2.svg", name: "Fresh Seafood", items: 12, bg: "bg-2" },
    { img: "category-3.svg", name: "Fast food", items: 12, bg: "bg-3" },
    { img: "category-4.svg", name: "Vegetables", items: 22, bg: "bg-4" },
    { img: "category-5.svg", name: "Bread and Juice", items: 15, bg: "bg-5" },
];

export default function CategorySlider3() {
    return (
        <section className="popular-categories section-padding" data-aos="fade-up" data-aos-delay="200">
            <div className="container">
                <div className="section-title">
                    <div className="title">
                        <h3>Popular Categories</h3>
                    </div>
                </div>
                
                <div className="carausel-8-columns-cover position-relative">
                    <Swiper
                        modules={[Navigation, Autoplay]}
                        spaceBetween={20}
                        // CONFIGURATION SPÉCIFIQUE HOME 3 : 8 Colonnes
                        slidesPerView={8}
                        navigation={true}
                        autoplay={{ delay: 4000, disableOnInteraction: false }}
                        loop={true}
                        breakpoints={{
                            0: { slidesPerView: 2 },
                            576: { slidesPerView: 3 },
                            768: { slidesPerView: 4 },
                            992: { slidesPerView: 6 },
                            1200: { slidesPerView: 8 }, // 8 colonnes sur grand écran
                        }}
                        className="carausel-8-columns"
                    >
                        {categories.map((cat, i) => (
                            <SwiperSlide key={i}>
                                {/* On utilise 'card-2' (petites cartes) comme sur Home 1 */}
                                <div className={`card-2 ${cat.bg} wow animate__animated animate__fadeInUp`}>
                                    <figure className="img-hover-scale overflow-hidden">
                                        <Link href="/shop">
                                            <img src={`/assets/imgs/theme/icons/${cat.img}`} alt={cat.name} />
                                        </Link>
                                    </figure>
                                    <h6><Link href="/shop">{cat.name}</Link></h6>
                                    <span>{cat.items} items</span>
                                </div>
                            </SwiperSlide>
                        ))}
                    </Swiper>
                </div>
            </div>
        </section>
    );
}