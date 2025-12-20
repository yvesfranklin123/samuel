'use client';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay, Navigation } from 'swiper/modules';
import 'swiper/css';

export default function AboutWelcome() {
    return (
        <section className="row align-items-center mb-50">
            <div className="col-lg-6">
                <img src="/assets/imgs/page/about-1.png" alt="Bienvenue" className="border-radius-15 mb-md-3 mb-lg-0 mb-sm-4" style={{width:'100%'}} />
            </div>
            <div className="col-lg-6">
                <div className="pl-25">
                    <h2 className="mb-30">Bienvenue chez Acropole</h2>
                    <p className="mb-25">Implantée au Cameroun, la Boulangerie Acropole est le fruit d'une ambition simple : offrir des produits de panification et de pâtisserie d'une fraîcheur irréprochable chaque jour.</p>
                    <p className="mb-50">Nous sélectionnons avec soin nos farines et nos ingrédients pour vous proposer une expérience gustative unique. De notre pain croustillant à nos gâteaux fondants, chaque produit raconte une histoire de passion et de tradition. Notre engagement envers la communauté camerounaise nous pousse à innover constamment pour vous servir le meilleur, tout en respectant les standards de qualité internationaux.</p>
                    
                    <div className="carausel-3-columns-cover position-relative">
                        <Swiper
                            modules={[Autoplay, Navigation]}
                            spaceBetween={20}
                            slidesPerView={3}
                            autoplay={{ delay: 3000 }}
                            loop={true}
                            className="carausel-3-columns"
                        >
                            <SwiperSlide><img src="/assets/imgs/page/about-2.png" alt="Pain frais" className="border-radius-15" /></SwiperSlide>
                            <SwiperSlide><img src="/assets/imgs/page/about-3.png" alt="Pâtisseries" className="border-radius-15" /></SwiperSlide>
                            <SwiperSlide><img src="/assets/imgs/page/about-4.png" alt="Boutique" className="border-radius-15" /></SwiperSlide>
                            <SwiperSlide><img src="/assets/imgs/page/about-2.png" alt="Artisanat" className="border-radius-15" /></SwiperSlide>
                        </Swiper>
                    </div>
                </div>
            </div>
        </section>
    );
}