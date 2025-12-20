'use client';

import { useState, useEffect, Suspense } from "react";
import Link from "next/link";
import { useSearchParams, useRouter } from "next/navigation";
import ShopSidebar from "@/components/shop/ShopSidebar";
import ProductList from "@/components/shop/ProductList"; 
import { ShopService } from "@/services/shop.service";
import Breadcrumb from "@/components/elements/Breadcrumb";
import { IoApps, IoAppsOutline } from "react-icons/io5";

function ShopListContent() {
    const searchParams = useSearchParams();
    const router = useRouter();
    
    // 1. Lecture des paramètres URL
    const categoryId = searchParams.get('categoryId');
    const sortParam = searchParams.get('sort') || 'newest'; 

    const [products, setProducts] = useState([]);
    const [loading, setLoading] = useState(true);

    // 2. Chargement des données
    useEffect(() => {
        const fetchProducts = async () => {
            setLoading(true);
            try {
                const catIdNum = categoryId ? Number(categoryId) : undefined;
                
                // Appel API
                const data = await ShopService.getProductsPaginated(0, 12, catIdNum, sortParam);
                
                const list = data.items || data.data || (Array.isArray(data) ? data : []);
                setProducts(list);
            } catch (error) {
                console.error(error);
            } finally {
                setLoading(false);
            }
        };

        fetchProducts();
    }, [categoryId, sortParam]); 

    // Changement de tri
    const handleSortChange = (newSort: string) => {
        const params = new URLSearchParams(searchParams.toString());
        params.set('sort', newSort);
        router.push(`/shop/list-right?${params.toString()}`);
    };

    return (
        <>
            <div className="shop-product-fillter">
                <div className="totall-product">
                    <p>Nous avons trouvé <strong className="text-brand">{products.length}</strong> produits !</p>
                </div>
                <div className="sort-by-product-area">
                    <div className="sort-by-cover">
                        <div className="sort-by-product-wrap">
                            <div className="sort-by"><span><IoAppsOutline className="mr-5"/>Trier par:</span></div>
                            <div className="sort-by-dropdown-wrap">
                                <span> 
                                    {sortParam === 'price_asc' ? 'Prix: Croissant' : 
                                     sortParam === 'price_desc' ? 'Prix: Décroissant' : 'Nouveauté'} 
                                    <i className="fi-rs-angle-small-down"></i>
                                </span>
                            </div>
                        </div>
                        <div className="sort-by-dropdown">
                            <ul>
                                <li><a onClick={() => handleSortChange('newest')} className={sortParam === 'newest' ? 'active' : ''}>Nouveauté</a></li>
                                <li><a onClick={() => handleSortChange('price_asc')} className={sortParam === 'price_asc' ? 'active' : ''}>Prix: Croissant</a></li>
                                <li><a onClick={() => handleSortChange('price_desc')} className={sortParam === 'price_desc' ? 'active' : ''}>Prix: Décroissant</a></li>
                            </ul>
                        </div>
                    </div>
                </div>
            </div>

            {loading ? (
                <div className="text-center p-5">Chargement...</div>
            ) : (
                <ProductList products={products} />
            )}
        </>
    );
}

export default function ShopListRight() {
    return (
        <main className="main">
            <Breadcrumb parent="Boutique" sub="Liste" />
            <div className="container mb-30">
                
                {/* --- LAYOUT STANDARD : SIDEBAR GAUCHE / CONTENU DROITE --- */}
                <div className="row flex-row-reverse"> 
                    
                    {/* 1. CONTENU PRINCIPAL (À DROITE GRÂCE À FLEX-ROW-REVERSE OU JUSTE PAR ORDRE) */}
                    {/* Si tu veux la sidebar à GAUCHE, le contenu doit être à DROITE */}
                    
                    <div className="col-lg-9"> {/* Zone Large pour les produits */}
                        <Suspense fallback={<div>Chargement...</div>}>
                            <ShopListContent />
                        </Suspense>
                    </div>

                    <div className="col-lg-3 primary-sidebar sticky-sidebar"> {/* Zone Etroite pour la Sidebar */}
                        <ShopSidebar />
                    </div>

                </div>
            </div>
        </main>
    );
}