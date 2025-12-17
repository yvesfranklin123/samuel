'use client';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay, Navigation } from 'swiper/modules';
import 'swiper/css';

export default function AboutWelcome() {
    return (
        <section className="row align-items-center mb-50">
            <div className="col-lg-6">
                <img src="/assets/imgs/page/about-1.png" alt="" className="border-radius-15 mb-md-3 mb-lg-0 mb-sm-4" style={{width:'100%'}} />
            </div>
            <div className="col-lg-6">
                <div className="pl-25">
                    <h2 className="mb-30">Welcome to Nest</h2>
                    <p className="mb-25">Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate id est laborum.</p>
                    <p className="mb-50">Ius ferri velit sanctus cu, sed at soleat accusata. Dictas prompta et Ut placerat legendos interpre.Donec vitae sapien ut libero venenatis faucibus. Nullam quis ante Etiam sit amet orci eget. Quis commodo odio aenean sed adipiscing. Turpis massa tincidunt dui ut ornare lectus. Auctor elit sed vulputate mi sit amet. Commodo consequat. Duis aute irure dolor in reprehenderit in voluptate id est laborum.</p>
                    
                    {/* Mini Slider 3 colonnes */}
                    <div className="carausel-3-columns-cover position-relative">
                        <Swiper
                            modules={[Autoplay, Navigation]}
                            spaceBetween={20}
                            slidesPerView={3}
                            autoplay={{ delay: 3000 }}
                            loop={true}
                            className="carausel-3-columns"
                        >
                            <SwiperSlide><img src="/assets/imgs/page/about-2.png" alt="" className="border-radius-15" /></SwiperSlide>
                            <SwiperSlide><img src="/assets/imgs/page/about-3.png" alt="" className="border-radius-15" /></SwiperSlide>
                            <SwiperSlide><img src="/assets/imgs/page/about-4.png" alt="" className="border-radius-15" /></SwiperSlide>
                            <SwiperSlide><img src="/assets/imgs/page/about-2.png" alt="" className="border-radius-15" /></SwiperSlide>
                        </Swiper>
                    </div>
                </div>
            </div>
        </section>
    );
}