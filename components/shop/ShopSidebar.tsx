'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import { ShopService } from '@/services/shop.service';

const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000';

export default function ShopSidebar() {
    const [categories, setCategories] = useState<any[]>([]);
    const [recentProducts, setRecentProducts] = useState<any[]>([]);
    const searchParams = useSearchParams();
    
    const activeCategoryId = searchParams.get('categoryId');

    // Helper Image
    const getImgUrl = (url: string) => {
        if (!url) return "/assets/imgs/theme/icons/category-1.svg"; // Icône par défaut
        if (url.startsWith('http') || url.startsWith('data:')) return url;
        // Nettoyage URL API
        return `${API_BASE_URL}/${url.replace(/\\/g, '/').replace('~', '').replace(/^\//, '')}`;
    };

    const getProductImg = (item: any) => {
        let url = item.imageUrls?.[0] || item.imageUrl;
        if (!url) return "/assets/imgs/shop/product-1-1.jpg";
        if (typeof url === 'object') url = url.url;
        if (url.startsWith('http')) return url;
        return `${API_BASE_URL}/${url.replace(/\\/g, '/').replace('~', '').replace(/^\//, '')}`;
    };

    useEffect(() => {
        const loadData = async () => {
            try {
                // 1. Catégories
                const catsData = await ShopService.getCategories();
                const cats = Array.isArray(catsData) ? catsData : (catsData.data || []);
                setCategories(cats);

                // 2. Nouveautés (3 derniers)
                const prodsData = await ShopService.getProductsPaginated(0, 3); 
                const prods = prodsData.items || prodsData.data || (Array.isArray(prodsData) ? prodsData : []);
                setRecentProducts(prods);
            } catch (e) { console.error(e); }
        };
        loadData();
    }, []);

    return (
        <>
            {/* Widget Catégories */}
            <div className="sidebar-widget widget-category-2 mb-30">
                <h5 className="section-title style-1 mb-30">Catégories</h5>
                <ul>
                    <li>
                        <Link href="/shop" className={!activeCategoryId ? 'text-brand fw-bold' : ''}>
                            Tout voir
                        </Link>
                    </li>
                    {categories.map((cat, idx) => (
                        <li key={cat.id || idx}>
                            <Link 
                                href={`/shop?categoryId=${cat.id}`}
                                className={activeCategoryId === String(cat.id) ? 'text-brand fw-bold' : ''}
                            >
                                <img 
                                    src={getImgUrl(cat.pictureUrl || cat.imageUrl)} 
                                    alt={cat.name} 
                                    style={{width:'25px', height:'25px', objectFit:'cover', marginRight:'10px'}} 
                                />
                                {cat.name}
                            </Link>
                            {cat.productCount > 0 && <span className="count">{cat.productCount}</span>}
                        </li>
                    ))}
                </ul>
            </div>

            {/* Widget Filtre Prix (Visuel) */}
            <div className="sidebar-widget price_range range mb-30">
                <h5 className="section-title style-1 mb-30">Filtrer par prix</h5>
                <div className="price-filter">
                    <div className="price-filter-inner">
                        <div id="slider-range" className="mb-20"></div>
                        <div className="d-flex justify-content-between">
                            <div className="caption">De: <strong className="text-brand">500 F</strong></div>
                            <div className="caption">À: <strong className="text-brand">100.000 F</strong></div>
                        </div>
                    </div>
                </div>
                <button className="btn btn-sm btn-default"><i className="fi-rs-filter mr-5"></i> Filtrer</button>
            </div>

            {/* Widget Nouveaux Produits */}
            <div className="sidebar-widget product-sidebar mb-30 p-30 bg-grey border-radius-10">
                <h5 className="section-title style-1 mb-30">Nouveautés</h5>
                {recentProducts.map((item, idx) => (
                    <div className="single-post clearfix" key={idx}>
                        <div className="image">
                            <img src={getProductImg(item)} alt="#" style={{width:'80px', height:'80px', objectFit:'cover'}}/>
                        </div>
                        <div className="content pt-10">
                            <h6><Link href={`/shop/product-right/${item.id}`}>{item.name}</Link></h6>
                            <p className="price mb-0 mt-5">{item.price} FCFA</p>
                        </div>
                    </div>
                ))}
            </div>

            <div className="banner-img mb-lg-0 d-lg-block d-none">
                <img src="/assets/imgs/banner/banner-11.png" alt="" style={{width:'100%', borderRadius:'10px'}} />
            </div>
        </>
    );
}