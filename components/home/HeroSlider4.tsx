'use client';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation, Pagination, Autoplay, EffectFade } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';
import 'swiper/css/effect-fade';

export default function HeroSlider4() {
    return (
        <section className="home-slider position-relative mb-30">
            <div className="home-slide-cover">
                <Swiper
                    modules={[Navigation, Pagination, Autoplay, EffectFade]}
                    effect="fade"
                    spaceBetween={0}
                    slidesPerView={1}
                    navigation={true}
                    pagination={{ clickable: true }}
                    autoplay={{ delay: 4000 }}
                    loop={true}
                    className="hero-slider-1 style-4 dot-style-1 dot-style-1-position-1"
                >
                    <SwiperSlide>
                        <div className="single-hero-slider rectangle single-animation-wrap" style={{backgroundImage: "url('/assets/imgs/slider/slider-5.png')", minHeight: '500px', display: 'flex', alignItems: 'center', borderRadius: '30px', backgroundSize: 'cover'}}>
                            <div className="slider-content pl-60 p-10">
                                <h1 className="display-2 mb-40 text-brand-heading" data-aos="fade-up" data-aos-delay="100">
                                    Don’t miss<br />
                                    amazing deals
                                </h1>
                                <p className="mb-65 text-brand-body" data-aos="fade-up" data-aos-delay="300">Sign up for the daily newsletter</p>
                                <form className="form-subcriber d-flex" data-aos="fade-up" data-aos-delay="500">
                                    <input type="email" placeholder="Your email address" className='bg-white'/>
                                    <button className="btn bg-brand text-white" type="submit">Subscribe</button>
                                </form>
                            </div>
                        </div>
                    </SwiperSlide>
                    <SwiperSlide>
                        <div className="single-hero-slider rectangle single-animation-wrap" style={{backgroundImage: "url('/assets/imgs/slider/slider-6.png')", minHeight: '500px', display: 'flex', alignItems: 'center', borderRadius: '30px', backgroundSize: 'cover'}}>
                            <div className="slider-content pl-60 p-10">
                                <h1 className="display-2 mb-40 text-brand-heading" data-aos="fade-up" data-aos-delay="100">
                                    Fresh Vegetables<br />
                                    Big discount
                                </h1>
                                <p className="mb-65 text-brand-body" data-aos="fade-up" data-aos-delay="300">Save up to 50% off on your first order</p>
                                <form className="form-subcriber d-flex" data-aos="fade-up" data-aos-delay="500">
                                    <input type="email" placeholder="Your email address" className='bg-white'/>
                                    <button className="btn bg-brand text-white" type="submit">Subscribe</button>
                                </form>
                            </div>
                        </div>
                    </SwiperSlide>
                </Swiper>
            </div>
        </section>
    );
}