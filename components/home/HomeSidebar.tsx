'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { ShopService } from '@/services/shop.service';

const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000';

export default function HomeSidebar() {
    const [categories, setCategories] = useState<any[]>([]);
    const [recentProducts, setRecentProducts] = useState<any[]>([]);

    // Helper image (même logique que Header)
    const getImgUrl = (url: string) => {
        if (!url) return "/assets/imgs/theme/icons/category-1.svg";
        if (url.startsWith('http') || url.startsWith('data:')) return url;
        return `${API_BASE_URL}/${url.replace(/\\/g, '/').replace('~', '').replace(/^\//, '')}`;
    };

    useEffect(() => {
        const loadData = async () => {
            try {
                // 1. Charger les catégories
                const catsData = await ShopService.getCategories();
                const cats = Array.isArray(catsData) ? catsData : (catsData.data || []);
                setCategories(cats);

                // 2. Charger les produits récents (ex: les 3 derniers)
                const prodsData = await ShopService.getProductsPaginated(0, 3);
                const prods = prodsData.items || prodsData.data || [];
                setRecentProducts(prods);

            } catch (e) {
                console.error("Erreur sidebar", e);
            }
        };
        loadData();
    }, []);

    return (
        <>
            {/* --- WIDGET 1 : CATÉGORIES DYNAMIQUES --- */}
            <div className="sidebar-widget widget-category-2 mb-30" data-aos="fade-up" data-aos-delay="0">
                <h5 className="section-title style-1 mb-30">Catégories</h5>
                <ul>
                    {categories.slice(0, 10).map((cat, idx) => (
                        <li key={cat.id || idx}>
                            {/* LIEN DE FILTRE CORRIGÉ : ?categoryId=... */}
                            <Link href={`/shop?categoryId=${cat.id}`}>
                                <img 
                                    src={getImgUrl(cat.pictureUrl || cat.imageUrl)} 
                                    alt={cat.name} 
                                    style={{width:'25px', height:'25px', objectFit:'cover', marginRight:'10px'}}
                                />
                                {cat.name}
                            </Link>
                            {/* Affiche le nombre de produits si l'API le fournit, sinon rien */}
                            {cat.count && <span className="count">{cat.count}</span>}
                        </li>
                    ))}
                    
                    {categories.length === 0 && <li>Chargement...</li>}
                </ul>
            </div>

            {/* --- WIDGET 2 : FILTRE PRIX (STATIQUE POUR L'INSTANT) --- */}
            {/* Note: Pour rendre ce slider fonctionnel, il faut une librairie externe complexe. 
                Je le laisse visuel pour le moment comme demandé. */}


            {/* --- WIDGET 3 : NOUVEAUX PRODUITS DYNAMIQUES --- */}
            <div className="sidebar-widget product-sidebar mb-30 p-30 bg-grey border-radius-10" data-aos="fade-up" data-aos-delay="200">
                <h5 className="section-title style-1 mb-30">Nouveautés</h5>
                
                {recentProducts.map((item, idx) => {
                    // Gestion image produit
                    let img = item.imageUrls?.[0] || item.imageUrl || "/assets/imgs/shop/product-1-1.jpg";
                    if(typeof img === 'object') img = img.url;
                    if(!img.startsWith('http')) img = `${API_BASE_URL}/${img.replace(/\\/g, '/').replace(/^\//, '')}`;

                    return (
                        <div className="single-post clearfix" key={item.id || idx}>
                            <div className="image">
                                <img src={img} alt={item.name} style={{width:'80px', height:'80px', objectFit:'cover'}} />
                            </div>
                            <div className="content pt-10">
                                <h5><Link href={`/product-right/${item.id}`}>{item.name}</Link></h5>
                                <p className="price mb-0 mt-5">{item.price} FCFA</p>
                                <div className="product-rate">
                                    <div className="product-rating" style={{width: "90%"}}></div>
                                </div>
                            </div>
                        </div>
                    );
                })}

                {recentProducts.length === 0 && <p>Aucun nouveau produit.</p>}
            </div>

            {/* --- WIDGET 4 : BANNIÈRE --- */}

        </>
    );
}