'use client';

import { useEffect, useState } from "react";
import Link from "next/link";
import { ShopService } from "@/services/shop.service";
import { getImageUrl, formatPrice } from "@/lib/product-helper"; // Import des helpers
import { useBasket } from "@/contexts/BasketContext"; 

export default function ProductTabs() {
    const [products, setProducts] = useState<any[]>([]);
    const [loading, setLoading] = useState(true);
    const { addToBasket } = useBasket(); 

    useEffect(() => {
        const loadProducts = async () => {
            try {
                // On récupère les 10 premiers produits
                const data = await ShopService.getProductsPaginated(0, 10);
                const list = data.items || data.data || (Array.isArray(data) ? data : []);
                setProducts(list);
            } catch (e) { 
                console.error("Erreur chargement produits accueil:", e); 
            } finally { 
                setLoading(false); 
            }
        };
        loadProducts();
    }, []);

    if (loading) return <div>Chargement des produits...</div>;

    return (
        <div className="tab-content wow fadeIn animated">
            <div className="tab-pane fade show active">
                <div className="row product-grid-4">
                    {products.map((item, i) => {
                        // 1. Gestion Image sécurisée
                        const img = getImageUrl(item);
                        
                        // 2. Nom de catégorie (avec fallback)
                        const catName = item.category?.name || item.CategoryName || "Boutique";

                        return (
                            <div className="col-lg-3 col-md-4 col-12 col-sm-6" key={i}>
                                <div className="product-cart-wrap mb-30">
                                    <div className="product-img-action-wrap">
                                        <div className="product-img product-img-zoom">
                                            <Link href={`/shop/product-right/${item.id}`}>
                                                <img 
                                                    className="default-img" 
                                                    src={img} 
                                                    alt={item.name} 
                                                    style={{height:'200px', objectFit:'cover'}} 
                                                />
                                                <img 
                                                    className="hover-img" 
                                                    src={img} 
                                                    alt={item.name} 
                                                />
                                            </Link>
                                        </div>
                                        <div className="product-badges product-badges-position product-badges-mrg">
                                            <span className="hot">Hot</span>
                                        </div>
                                    </div>
                                    
                                    <div className="product-content-wrap">
                                        <div className="product-category">
                                            <Link href="/shop">{catName}</Link>
                                        </div>
                                        
                                        <h2><Link href={`/shop/product-right/${item.id}`}>{item.name}</Link></h2>
                                        
                                        <div className="product-price">
                                            {/* 3. Affichage Prix formaté */}
                                            <span>{formatPrice(item.price)}</span>
                                            {item.oldPrice && (
                                                <span className="old-price">{formatPrice(item.oldPrice)}</span>
                                            )}
                                        </div>
                                        
                                        <div className="product-action-1 show">
                                            {/* 4. Action Ajout Panier */}
                                            <a 
                                                aria-label="Ajouter au panier" 
                                                className="action-btn hover-up cursor-pointer" 
                                                onClick={() => addToBasket(item)}
                                            >
                                                <i className="fi-rs-shopping-bag-add"></i>
                                            </a>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        );
                    })}
                </div>
            </div>
        </div>
    );
}