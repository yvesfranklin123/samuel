'use client';

// 1. Imports de Swiper (Le moteur du slider)
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation, Pagination, Autoplay, EffectFade } from 'swiper/modules';

// 2. Imports des styles Swiper obligatoires
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';
import 'swiper/css/effect-fade';

// 3. Configuration des données des slides
const slides = [
    {
        id: 1,
        title: "Don’t miss amazing grocery deals",
        subtitle: "Sign up for the daily newsletter",
        image: "/assets/imgs/slider/slider-1.png",
    },
    {
        id: 2,
        title: "Fresh Vegetables Big discount",
        subtitle: "Save up to 50% off on your first order",
        image: "/assets/imgs/slider/slider-2.png",
    }
];

export default function HeroSlider() {
    return (
        <section className="home-slider position-relative mb-30">
            <div className="container">
                <div className="home-slide-cover mt-30">
                    <Swiper
                        // Modules actifs
                        modules={[Navigation, Pagination, Autoplay, EffectFade]}
                        effect="fade" // Effet de fondu
                        spaceBetween={0}
                        slidesPerView={1}
                        navigation={true} // Flèches
                        pagination={{ clickable: true }} // Points en bas
                        autoplay={{ delay: 4000, disableOnInteraction: false }} // Défilement auto
                        loop={true} // Boucle infinie
                        className="hero-slider-1 style-4 dot-style-1 dot-style-1-position-1"
                    >
                        {slides.map((slide) => (
                            <SwiperSlide key={slide.id}>
                                <div 
                                    className="single-hero-slider single-animation-wrap" 
                                    style={{ 
                                        backgroundImage: `url(${slide.image})`,
                                        // Styles importants pour éviter le saut au chargement et centrer
                                        minHeight: '500px',
                                        display: 'flex',
                                        alignItems: 'center',
                                        backgroundSize: 'cover',
                                        backgroundPosition: 'center',
                                        borderRadius: '30px'
                                    }}
                                >
                                    <div className="slider-content pl-60 p-10">
                                        
                                        {/* TITRE ANIMÉ (Délai 100ms) */}
                                        <h1 
                                            className="display-2 mb-40 text-brand-heading"
                                            data-aos="fade-up" 
                                            data-aos-delay="100"
                                        >
                                            {/* Gestion des sauts de ligne selon le slide */}
                                            {slide.title.includes("grocery") ? (
                                                <>Don’t miss amazing<br />grocery deals</>
                                            ) : (
                                                <>Fresh Vegetables<br />Big discount</>
                                            )}
                                        </h1>

                                        {/* SOUS-TITRE ANIMÉ (Délai 300ms) */}
                                        <p 
                                            className="mb-65 text-brand-body"
                                            data-aos="fade-up" 
                                            data-aos-delay="300"
                                        >
                                            {slide.subtitle}
                                        </p>
                                        
                                        {/* FORMULAIRE ANIMÉ (Délai 500ms) */}
                                        <form 
                                            className="form-subcriber d-flex"
                                            data-aos="fade-up" 
                                            data-aos-delay="500"
                                        >
                                            <input 
                                                type="email" 
                                                placeholder="Your email address" 
                                                className="bg-white" 
                                            />
                                            <button className="btn bg-brand text-white" type="submit">
                                                Subscribe
                                            </button>
                                        </form>

                                    </div>
                                </div>
                            </SwiperSlide>
                        ))}
                    </Swiper>
                    
                    {/* Les flèches de navigation sont générées automatiquement par Swiper 
                        grâce au CSS importé dans globals.css */}
                </div>
            </div>
        </section>
    );
}