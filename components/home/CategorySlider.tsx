'use client';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation, Autoplay } from 'swiper/modules';
import Link from 'next/link';

// Import des styles Swiper nécessaires
import 'swiper/css';
import 'swiper/css/navigation';

// Données des catégories (Images, Noms, Nombre d'articles, Couleur de fond)
const categories = [
    { img: "cat-13.png", name: "Cake & Milk", items: 26, bg: "bg-9" },
    { img: "cat-12.png", name: "Organic Kiwi", items: 28, bg: "bg-10" },
    { img: "cat-11.png", name: "Peach", items: 14, bg: "bg-11" },
    { img: "cat-9.png", name: "Red Apple", items: 54, bg: "bg-12" },
    { img: "cat-3.png", name: "Snack", items: 56, bg: "bg-13" },
    { img: "cat-1.png", name: "Vegetables", items: 72, bg: "bg-14" },
    { img: "cat-2.png", name: "Strawberry", items: 36, bg: "bg-15" },
    { img: "cat-4.png", name: "Black plum", items: 123, bg: "bg-12" },
    { img: "cat-5.png", name: "Custard apple", items: 34, bg: "bg-10" },
    { img: "cat-14.png", name: "Coffee & Tea", items: 89, bg: "bg-12" },
    { img: "cat-15.png", name: "Headphone", items: 87, bg: "bg-11" },
];

export default function CategorySlider() {
    return (
        <section 
            className="popular-categories section-padding" 
            data-aos="fade-up"      // Animation d'apparition vers le haut
            data-aos-delay="200"    // Délai de 200ms avant le début de l'animation
        >
            <div className="container">
                <div className="section-title">
                    <div className="title">
                        <h3>Featured Categories</h3>
                    </div>
                    {/* Les flèches de navigation sont gérées automatiquement par le module Navigation de Swiper */}
                </div>
                
                <div className="carausel-10-columns-cover position-relative">
                    <Swiper
                        modules={[Navigation, Autoplay]}
                        spaceBetween={20}
                        slidesPerView={10} // Valeur par défaut pour très grands écrans
                        autoplay={{ delay: 3000, disableOnInteraction: false }}
                        loop={true}
                        navigation={true} // Active les flèches de navigation
                        breakpoints={{
                            320: { slidesPerView: 2 },  // Mobile
                            576: { slidesPerView: 3 },  // Petit écran
                            768: { slidesPerView: 4 },  // Tablette
                            992: { slidesPerView: 6 },  // Laptop
                            1200: { slidesPerView: 8 }, // Desktop
                            1400: { slidesPerView: 10 }, // Grand écran
                        }}
                        className="carausel-10-columns"
                    >
                        {categories.map((cat, i) => (
                            <SwiperSlide key={i}>
                                {/* Utilisation de la classe 'hover-up' du template pour l'effet de survol */}
                                <div className={`card-2 ${cat.bg} hover-up`}>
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