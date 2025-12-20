'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import Countdown from 'react-countdown';
import { ShopService } from '@/services/shop.service';

const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000';

// Design du timer
const renderer = ({ days, hours, minutes, seconds, completed }: any) => {
    if (completed) return <span className="text-danger">Offre terminée!</span>;
    return (
        <div className="deals-countdown">
            <span className="countdown-section">
                <span className="countdown-amount hover-up">{days}</span>
                <span className="countdown-period"> j </span>
            </span>
            <span className="countdown-section">
                <span className="countdown-amount hover-up">{hours}</span>
                <span className="countdown-period"> h </span>
            </span>
            <span className="countdown-section">
                <span className="countdown-amount hover-up">{minutes}</span>
                <span className="countdown-period"> min </span>
            </span>
            <span className="countdown-section">
                <span className="countdown-amount hover-up">{seconds}</span>
                <span className="countdown-period"> sec </span>
            </span>
        </div>
    );
};

export default function DealsSection() {
    const [isMounted, setIsMounted] = useState(false);
    const [dealsProducts, setDealsProducts] = useState<any[]>([]);

    // Date de fin fictive (J+2) car l'API ne renvoie pas SaleEndDate pour l'instant
    const targetDate = Date.now() + 1000 * 60 * 60 * 48; 

    // Helper Image
    const getImgUrl = (item: any) => {
        let url = item.imageUrls?.[0] || item.imageUrl || item.images?.[0];
        if (!url) return "/assets/imgs/banner/banner-5.png"; // Fallback
        if (typeof url === 'object') url = url.url;
        if (url.startsWith('http')) return url;
        return `${API_BASE_URL}/${url.replace(/\\/g, '/').replace('~', '').replace(/^\//, '')}`;
    };

    useEffect(() => {
        setIsMounted(true);
        const loadDeals = async () => {
            try {
                // On récupère des produits
                const data = await ShopService.getProductsPaginated(0, 10);
                const list = data.items || data.data || [];
                
                // On filtre pour garder ceux qui ont un "Ancien Prix" (donc une promo)
                // Si aucun n'a de promo, on prend les 4 premiers par défaut
                const promos = list.filter((p: any) => p.oldPrice && p.oldPrice > p.price);
                const finalDeals = promos.length > 0 ? promos.slice(0, 4) : list.slice(0, 4);
                
                setDealsProducts(finalDeals);
            } catch (e) {
                console.error("Erreur deals:", e);
            }
        };
        loadDeals();
    }, []);

    if (!dealsProducts.length) return null;

    return (
        <section className="section-padding pb-5">
            <div className="container">
                <div className="section-title" data-aos="fade-up">
                    <h3 className="">Offres du Jour</h3>
                    <Link className="show-all" href="/shop">
                        Voir toutes les offres <i className="fi-rs-angle-right"></i>
                    </Link>
                </div>

                <div className="row">
                    {dealsProducts.map((product, i) => {
                        const imgUrl = getImgUrl(product);
                        const discount = product.oldPrice 
                            ? Math.round(((product.oldPrice - product.price) / product.oldPrice) * 100) 
                            : 0;

                        return (
                            <div className="col-xl-3 col-lg-4 col-md-6" key={product.id || i}>
                                <div className="product-cart-wrap style-2 wow animate__animated animate__fadeInUp" data-wow-delay={`${i * 0.2}s`}>
                                    <div className="product-img-action-wrap">
                                        <div className="product-img">
                                            <Link href={`/product-right/${product.id}`}>
                                                <img 
                                                    src={imgUrl} 
                                                    alt={product.name} 
                                                    style={{width:'100%', height:'200px', objectFit:'cover'}} 
                                                />
                                            </Link>
                                        </div>
                                    </div>
                                    
                                    <div className="product-content-wrap">
                                        <div className="deals-countdown-wrap">
                                            {isMounted ? (
                                                <Countdown date={targetDate} renderer={renderer} />
                                            ) : (
                                                <div className="deals-countdown">...</div>
                                            )}
                                        </div>
                                        
                                        <div className="deals-content">
                                            <h2><Link href={`/product-right/${product.id}`}>{product.name}</Link></h2>
                                            
                                            {/* Note statique 4.0 pour l'instant */}
                                            <div className="product-rate-cover">
                                                <div className="product-rate d-inline-block">
                                                    <div className="product-rating" style={{ width: "80%" }}></div>
                                                </div>
                                                <span className="font-small ml-5 text-muted"> (4.0)</span>
                                            </div>
                                            
                                            <div>
                                                <span className="font-small text-muted">
                                                    Catégorie: <Link href="/shop">{product.category?.name || 'Top'}</Link>
                                                </span>
                                            </div>

                                            <div className="product-card-bottom">
                                                <div className="product-price">
                                                    <span>{product.price} FCFA</span>
                                                    {product.oldPrice && <span className="old-price">{product.oldPrice} FCFA</span>}
                                                </div>
                                                <div className="add-cart">
                                                    <Link className="add" href={`/product-right/${product.id}`}>
                                                        <i className="fi-rs-shopping-cart mr-5"></i> + 
                                                    </Link>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        );
                    })}
                </div>
            </div>
        </section>
    );
}