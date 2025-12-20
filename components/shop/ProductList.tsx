'use client';

import Link from "next/link";
import { IoBagAddOutline, IoStar, IoStarOutline } from "react-icons/io5";
import { useBasket } from "@/contexts/BasketContext"; // Import

interface ProductListProps {
    products: any[];
}

const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000';

export default function ProductList({ products }: ProductListProps) {
    const { addToBasket } = useBasket(); // Hook

    const getImgUrl = (item: any) => {
        let url = item.imageUrls?.[0] || item.imageUrl || item.images?.[0];
        if (!url) return "/assets/imgs/shop/product-1-1.jpg";
        if (typeof url === 'object') url = url.url;
        if (url.startsWith('http')) return url;
        return `${API_BASE_URL}/${url.replace(/\\/g, '/').replace('~', '').replace(/^\//, '')}`;
    };

    if (!products || products.length === 0) {
        return <div className="mt-5 text-center"><h3>Aucun produit trouvé.</h3></div>;
    }

    return (
        <div className="product-list mb-50">
            {products.map((item, i) => {
                const imgUrl = getImgUrl(item);
                const discount = item.oldPrice ? Math.round(((item.oldPrice - item.price) / item.oldPrice) * 100) : 0;

                return (
                    <div className="product-cart-wrap" key={item.id || i}>
                        <div className="product-img-action-wrap">
                            <div className="product-img product-img-zoom">
                                <div className="product-img-inner">
                                    <Link href={`/shop/product-right/${item.id}`}>
                                        <img className="default-img" src={imgUrl} alt={item.name} style={{height: '200px', objectFit:'cover'}} />
                                        <img className="hover-img" src={imgUrl} alt={item.name} />
                                    </Link>
                                </div>
                            </div>
                            <div className="product-action-1">
                                <Link aria-label="Aperçu" className="action-btn hover-up" href={`/shop/product-right/${item.id}`}><i className="fi-rs-eye"></i></Link>
                            </div>
                            <div className="product-badges product-badges-position product-badges-mrg">
                                {discount > 0 && <span className="sale">-{discount}%</span>}
                                {item.stockQuantity <= 0 && <span className="hot">Rupture</span>}
                            </div>
                        </div>
                        
                        <div className="product-content-wrap">
                            <div className="product-category">
                                <Link href="/shop">{item.category?.name || item.categoryName || 'Boutique'}</Link>
                            </div>
                            <h2><Link href={`/shop/product-right/${item.id}`}>{item.name}</Link></h2>
                            <div className="product-rate-cover">
                                <div className="product-rate d-inline-block">
                                    <div className="product-rating" style={{width: '90%'}}></div>
                                </div>
                                <span className="font-small ml-5 text-muted"> (4.0)</span>
                            </div>
                            <p className="mt-15 mb-15">{item.shortDescription || item.description || "Pas de description."}</p>
                            
                            <div className="product-price">
                                <span>{item.price} FCFA</span>
                                {item.oldPrice && <span className="old-price">{item.oldPrice} FCFA</span>}
                            </div>
                            
                            <div className="mt-30 d-flex align-items-center">
                                {/* BOUTON AJOUTER */}
                                <a className="btn cursor-pointer" onClick={() => addToBasket(item)}>
                                    <IoBagAddOutline className="mr-5"/> Ajouter au panier
                                </a>
                            </div>
                        </div>
                    </div>
                );
            })}
        </div>
    );
}