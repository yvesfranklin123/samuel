'use client';
import { useEffect, useState } from 'react';
import Link from 'next/link';
import Countdown from 'react-countdown';

// Design du timer (Cases Carrées)
const renderer = ({ days, hours, minutes, seconds, completed }: any) => {
    if (completed) return <span>Deal Ended!</span>;
    return (
        <div className="deals-countdown">
            <span className="countdown-section">
                <span className="countdown-amount hover-up">{days}</span>
                <span className="countdown-period"> days </span>
            </span>
            <span className="countdown-section">
                <span className="countdown-amount hover-up">{hours}</span>
                <span className="countdown-period"> hours </span>
            </span>
            <span className="countdown-section">
                <span className="countdown-amount hover-up">{minutes}</span>
                <span className="countdown-period"> mins </span>
            </span>
            <span className="countdown-section">
                <span className="countdown-amount hover-up">{seconds}</span>
                <span className="countdown-period"> sec </span>
            </span>
        </div>
    );
};

// Données des deals
const deals = [
    { id: 1, title: "Seeds of Change Organic Quinoa", img: "banner-5.png", date: Date.now() + 500000000 },
    { id: 2, title: "Perdue Simply Smart Organics", img: "banner-6.png", date: Date.now() + 800000000 },
    { id: 3, title: "Signature Wood-Fired Mushroom", img: "banner-7.png", date: Date.now() + 120000000 },
    { id: 4, title: "Simply Lemonade with Raspberry", img: "banner-8.png", date: Date.now() + 900000000 },
];

export default function DealsSection() {
    // État pour savoir si on est sur le navigateur (Client)
    const [isMounted, setIsMounted] = useState(false);

    useEffect(() => {
        setIsMounted(true);
    }, []);

    return (
        <section className="section-padding pb-5">
            <div className="container">
                {/* TITRE ANIMÉ */}
                <div 
                    className="section-title" 
                    data-aos="fade-up" 
                    data-aos-delay="0"
                >
                    <h3 className="">Deals Of The Day</h3>
                    <Link className="show-all" href="/shop">
                        All Deals <i className="fi-rs-angle-right"></i>
                    </Link>
                </div>

                <div className="row">
                    {deals.map((deal, i) => (
                        <div 
                            className={`col-xl-3 col-lg-4 col-md-6 ${i > 1 ? 'd-none d-lg-block' : ''} ${i > 2 ? 'd-none d-xl-block' : ''}`} 
                            key={deal.id}
                        >
                            {/* CARTE PRODUIT ANIMÉE AVEC DÉLAI CASCADE */}
                            <div 
                                className="product-cart-wrap style-2" 
                                data-aos="fade-up" 
                                data-aos-delay={i * 100} // Chaque carte apparaît 100ms après la précédente
                            >
                                <div className="product-img-action-wrap">
                                    <div className="product-img">
                                        <Link href="/shop">
                                            <img src={`/assets/imgs/banner/${deal.img}`} alt="" />
                                        </Link>
                                    </div>
                                </div>
                                
                                <div className="product-content-wrap">
                                    <div className="deals-countdown-wrap">
                                        {/* COMPTE À REBOURS SÉCURISÉ */}
                                        {isMounted ? (
                                            <Countdown date={deal.date} renderer={renderer} />
                                        ) : (
                                            <div className="deals-countdown">
                                                <span className="countdown-section"><span className="countdown-amount">00</span></span>
                                                <span className="countdown-section"><span className="countdown-amount">00</span></span>
                                                <span className="countdown-section"><span className="countdown-amount">00</span></span>
                                                <span className="countdown-section"><span className="countdown-amount">00</span></span>
                                            </div>
                                        )}
                                    </div>
                                    
                                    <div className="deals-content">
                                        <h2><Link href="/shop">{deal.title}</Link></h2>
                                        <div className="product-rate-cover">
                                            <div className="product-rate d-inline-block">
                                                <div className="product-rating" style={{ width: "90%" }}></div>
                                            </div>
                                            <span className="font-small ml-5 text-muted"> (4.0)</span>
                                        </div>
                                        <div>
                                            <span className="font-small text-muted">By <Link href="/vendor">NestFood</Link></span>
                                        </div>
                                        <div className="product-card-bottom">
                                            <div className="product-price">
                                                <span>$32.85</span>
                                                <span className="old-price">$33.8</span>
                                            </div>
                                            <div className="add-cart">
                                                <button className="add">
                                                    <i className="fi-rs-shopping-cart mr-5"></i>Add 
                                                </button>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}