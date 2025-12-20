'use client';

import Link from "next/link";
import { IoBagAddOutline } from "react-icons/io5";
import { useBasket } from "@/contexts/BasketContext"; // Import

interface ProductGridProps {
    products: any[];
}

const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000';

export default function ProductGridFull({ products }: ProductGridProps) {
    const { addToBasket } = useBasket(); // Hook

    const getImgUrl = (item: any) => {
        let url = item.imageUrls?.[0] || item.imageUrl || item.images?.[0];
        if (!url) return "/assets/imgs/shop/product-1-1.jpg";
        if (typeof url === 'object') url = url.url || url.Url;
        if (url.startsWith('http') || url.startsWith('data:')) return url;
        return `${API_BASE_URL}/${url.replace(/\\/g, '/').replace('~', '').replace(/^\//, '')}`;
    };

    if (!products || products.length === 0) {
        return (
            <div className="mt-5 text-center">
                <h3>Aucun produit trouvé 😔</h3>
                <p>Essayez une autre catégorie ou revenez plus tard.</p>
            </div>
        );
    }

    return (
        <div className="row product-grid-3">
            {products.map((item, i) => {
                const imgUrl = getImgUrl(item);
                const categoryName = item.category?.name || item.categoryName || "Boutique";
                const isNew = false; 
                const isHot = item.stockQuantity < 5 && item.stockQuantity > 0;
                const discount = item.oldPrice ? Math.round(((item.oldPrice - item.price) / item.oldPrice) * 100) : 0;

                return (
                    <div className="col-lg-4 col-md-4 col-12 col-sm-6" key={item.id || i}>
                        <div className="product-cart-wrap mb-30">
                            <div className="product-img-action-wrap">
                                <div className="product-img product-img-zoom">
                                    <Link href={`/product-right/${item.id}`}>
                                        <img className="default-img" src={imgUrl} alt={item.name} style={{height: '250px', objectFit: 'cover'}} onError={(e) => { e.currentTarget.src = "/assets/imgs/shop/product-1-1.jpg"; }} />
                                        <img className="hover-img" src={imgUrl} alt={item.name} />
                                    </Link>
                                </div>
                                
                                <div className="product-action-1">
                                    <Link aria-label="Voir détails" className="action-btn hover-up" href={`/shop/product-right/${item.id}`}>
                                        <i className="fi-rs-eye"></i>
                                    </Link>
                                </div>

                                <div className="product-badges product-badges-position product-badges-mrg">
                                    {isHot && <span className="hot">Hot</span>}
                                    {discount > 0 && <span className="sale">-{discount}%</span>}
                                    {isNew && <span className="new">New</span>}
                                </div>
                            </div>
                            
                            <div className="product-content-wrap">
                                <div className="product-category">
                                    <Link href="/shop">{categoryName}</Link>
                                </div>
                                <h2><Link href={`/shop/product-right/${item.id}`}>{item.name}</Link></h2>
                                
                                <div className="product-rate-cover">
                                    <div className="product-rate d-inline-block">
                                        <div className="product-rating" style={{ width: "90%" }}></div>
                                    </div>
                                    <span className="font-small ml-5 text-muted"> (4.0)</span>
                                </div>

                                <div className="product-card-bottom">
                                    <div className="product-price">
                                        <span>{item.price} FCFA</span>
                                        {item.oldPrice && <span className="old-price">{item.oldPrice} FCFA</span>}
                                    </div>
                                    <div className="add-cart">
                                        {/* BOUTON AJOUTER */}
                                        <a className="add cursor-pointer" onClick={() => addToBasket(item)}>
                                            <IoBagAddOutline className="mr-5"/> Ajouter
                                        </a>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                );
            })}
        </div>
    );
}