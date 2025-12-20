'use client';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation, Autoplay } from 'swiper/modules';
import Link from 'next/link';
import 'swiper/css';
import 'swiper/css/navigation';

// Données des petites catégories
const categories = [
    { img: "cat-13.png", name: "Cake & Milk", items: 26, bg: "bg-9" },
    { img: "cat-12.png", name: "Oganic Kiwi", items: 28, bg: "bg-10" },
    { img: "cat-11.png", name: "Peach", items: 14, bg: "bg-11" },
    { img: "cat-9.png", name: "Red Apple", items: 54, bg: "bg-12" },
    { img: "cat-3.png", name: "Snack", items: 56, bg: "bg-13" },
    { img: "cat-1.png", name: "Vegetables", items: 72, bg: "bg-14" },
    { img: "cat-2.png", name: "Strawberry", items: 36, bg: "bg-15" },
    { img: "cat-4.png", name: "Black plum", items: 123, bg: "bg-12" },
    { img: "cat-5.png", name: "Custard apple", items: 34, bg: "bg-10" },
    { img: "cat-14.png", name: "Coffe & Tea", items: 89, bg: "bg-12" },
    { img: "cat-15.png", name: "Headphone", items: 87, bg: "bg-11" },
];

export default function CategorySlider5() {
    return (
        <section className="popular-categories section-padding" data-aos="fade-up" data-aos-delay="0">
            <div className="container">
                <div className="section-title">
                    <div className="title">
                        <h3>Featured Categories</h3>
                        {/* LES LIENS/ONGLETS À CÔTÉ DU TITRE (Spécifique Home 5) */}
                        <ul className="list-inline nav nav-tabs links">
                            <li className="list-inline-item nav-item">
                                <Link className="nav-link" href="/shop">Cake & Milk</Link>
                            </li>
                            <li className="list-inline-item nav-item">
                                <Link className="nav-link" href="/shop">Coffees & Teas</Link>
                            </li>
                            <li className="list-inline-item nav-item">
                                <Link className="nav-link active" href="/shop">Pet Foods</Link>
                            </li>
                            <li className="list-inline-item nav-item">
                                <Link className="nav-link" href="/shop">Vegetables</Link>
                            </li>
                        </ul>
                    </div>
                    {/* Les flèches sont gérées par Swiper navigation={true} */}
                </div>
                
                <div className="carausel-10-columns-cover position-relative">
                    <Swiper
                        modules={[Navigation, Autoplay]}
                        spaceBetween={20}
                        slidesPerView={10} // 10 colonnes pour les petites cartes
                        navigation={true}
                        autoplay={{ delay: 3000, disableOnInteraction: false }}
                        loop={true}
                        breakpoints={{
                            0: { slidesPerView: 2 },
                            576: { slidesPerView: 3 },
                            768: { slidesPerView: 4 },
                            992: { slidesPerView: 6 },
                            1200: { slidesPerView: 8 },
                            1400: { slidesPerView: 10 },
                        }}
                        className="carausel-10-columns"
                    >
                        {categories.map((cat, i) => (
                            <SwiperSlide key={i}>
                                {/* Style 'card-2' (Petite carte avec fond coloré) */}
                                <div className={`card-2 ${cat.bg} wow animate__animated animate__fadeInUp`} data-aos="fade-up" data-aos-delay={i * 50}>
                                    <figure className="img-hover-scale overflow-hidden">
                                        <Link href="/shop">
                                            <img src={`/assets/imgs/shop/${cat.img}`} alt={cat.name} />
                                        </Link>
                                    </figure>
                                    <h6>
                                        <Link href="/shop/grid-right/">{cat.name}</Link>
                                    </h6>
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