'use client';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation, Autoplay } from 'swiper/modules';
import Link from 'next/link';
import 'swiper/css';
import 'swiper/css/navigation';

// Données spécifiques pour ce slider (souvent des catégories plus larges)
const categories = [
    { img: "category-1.svg", name: "Milks & Dairies", items: 30, bg: "bg-1" },
    { img: "category-2.svg", name: "Clothing", items: 35, bg: "bg-2" },
    { img: "category-3.svg", name: "Pet Foods", items: 42, bg: "bg-3" },
    { img: "category-4.svg", name: "Baking material", items: 68, bg: "bg-4" },
    { img: "category-5.svg", name: "Fresh Fruit", items: 87, bg: "bg-5" },
    { img: "category-1.svg", name: "Wines & Drinks", items: 25, bg: "bg-1" }, // On répète pour l'exemple
    { img: "category-2.svg", name: "Fresh Seafood", items: 12, bg: "bg-2" },
];

export default function CategorySlider2() {
    return (
        <section className="popular-categories section-padding" data-aos="fade-up" data-aos-delay="200">
            <div className="container">
                <div className="section-title">
                    <div className="title">
                        <h3>Shop by Categories</h3>
                        {/* Notez le titre différent ici */}
                    </div>
                </div>
                
                <div className="carausel-6-columns-cover position-relative">
                    <Swiper
                        modules={[Navigation, Autoplay]}
                        spaceBetween={20}
                        // On affiche 6 éléments au lieu de 10
                        slidesPerView={6}
                        navigation={true}
                        autoplay={{ delay: 5000, disableOnInteraction: false }}
                        loop={true}
                        breakpoints={{
                            320: { slidesPerView: 1 },
                            576: { slidesPerView: 2 },
                            768: { slidesPerView: 3 },
                            992: { slidesPerView: 4 },
                            1200: { slidesPerView: 6 },
                        }}
                        className="carausel-6-columns"
                    >
                        {categories.map((cat, i) => (
                            <SwiperSlide key={i}>
                                {/* Utilisation de 'card-1' au lieu de 'card-2' */}
                                <div className={`card-1 ${cat.bg} wow animate__animated animate__fadeInUp`}>
                                    <figure className="img-hover-scale overflow-hidden">
                                        <Link href="/shop">
                                            {/* Les icônes sont souvent différentes ici (svg) */}
                                            <img src={`/assets/imgs/theme/icons/${cat.img}`} alt={cat.name} />
                                        </Link>
                                    </figure>
                                    <h5>
                                        <Link href="/shop">{cat.name}</Link>
                                    </h5>
                                </div>
                            </SwiperSlide>
                        ))}
                    </Swiper>
                </div>
            </div>
        </section>
    );
}