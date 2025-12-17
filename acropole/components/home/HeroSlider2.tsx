'use client';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation, Pagination, Autoplay, EffectFade } from 'swiper/modules';
import Link from 'next/link';
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';
import 'swiper/css/effect-fade';

export default function HeroSlider2() {
    return (
        <section className="home-slider style-2 position-relative mb-50">
            <div className="container">
                <div className="row">
                    <div className="col-xl-8 col-lg-12">
                        <div className="home-slide-cover">
                            <Swiper
                                modules={[Navigation, Pagination, Autoplay, EffectFade]}
                                effect="fade"
                                spaceBetween={0}
                                slidesPerView={1}
                                navigation={true}
                                pagination={{ clickable: true }}
                                autoplay={{ delay: 4000, disableOnInteraction: false }}
                                loop={true}
                                className="hero-slider-1 style-4 dot-style-1 dot-style-1-position-1"
                            >
                                {/* SLIDE 1 */}
                                <SwiperSlide>
                                    <div className="single-hero-slider single-animation-wrap" style={{ 
                                        backgroundImage: "url('/assets/imgs/slider/slider-3.png')",
                                        minHeight: '450px', 
                                        display: 'flex', 
                                        alignItems: 'center', 
                                        backgroundSize: 'cover', 
                                        borderRadius: '10px'
                                    }}>
                                        <div className="slider-content pl-60 p-10">
                                            <h1 className="display-2 mb-40" data-aos="fade-up" data-aos-delay="100">
                                                Pure Coffee <br />
                                                Big discount
                                            </h1>
                                            <p className="mb-65" data-aos="fade-up" data-aos-delay="300">
                                                Save up to 50% off on your first order
                                            </p>
                                            <form className="form-subcriber d-flex" data-aos="fade-up" data-aos-delay="500">
                                                <input type="email" placeholder="Your email address" />
                                                <button className="btn" type="submit">Subscribe</button>
                                            </form>
                                        </div>
                                    </div>
                                </SwiperSlide>

                                {/* SLIDE 2 */}
                                <SwiperSlide>
                                    <div className="single-hero-slider single-animation-wrap" style={{ 
                                        backgroundImage: "url('/assets/imgs/slider/slider-4.png')",
                                        minHeight: '450px', 
                                        display: 'flex', 
                                        alignItems: 'center', 
                                        backgroundSize: 'cover', 
                                        borderRadius: '10px'
                                    }}>
                                        <div className="slider-content pl-60 p-10">
                                            <h1 className="display-2 mb-40" data-aos="fade-up" data-aos-delay="100">
                                                Snacks Box <br />
                                                daily save
                                            </h1>
                                            <p className="mb-65" data-aos="fade-up" data-aos-delay="300">
                                                Sign up for the daily newsletter
                                            </p>
                                            <form className="form-subcriber d-flex" data-aos="fade-up" data-aos-delay="500">
                                                <input type="email" placeholder="Your email address" />
                                                <button className="btn" type="submit">Subscribe</button>
                                            </form>
                                        </div>
                                    </div>
                                </SwiperSlide>
                            </Swiper>
                        </div>
                    </div>

                    {/* BANNIÈRE LATÉRALE (Spécifique Home 2) */}
                    <div className="col-xl-4 d-none d-xl-block">
                        <div className="banner-img mb-15 wow animate__animated animate__fadeInUp" data-aos="fade-left" data-aos-delay="200">
                            <img src="/assets/imgs/banner/banner-1.png" alt="" style={{borderRadius: '10px', height: '215px', objectFit: 'cover', width: '100%'}} />
                            <div className="banner-text">
                                <span>Organic</span>
                                <h4>
                                    Save 17% <br />
                                    on Oganic <br />
                                    Juice
                                </h4>
                            </div>
                        </div>
                        <div className="banner-img wow animate__animated animate__fadeInUp" data-aos="fade-left" data-aos-delay="400">
                            <img src="/assets/imgs/banner/banner-2.png" alt="" style={{borderRadius: '10px', height: '215px', objectFit: 'cover', width: '100%'}} />
                            <div className="banner-text">
                                <span>Organic</span>
                                <h4>
                                    Order Now <br />
                                    Fast Delivery
                                </h4>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}