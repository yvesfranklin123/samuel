'use client';

import { useState, useEffect, Suspense } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import ShopSidebar from "@/components/shop/ShopSidebar";
import ProductGridFull from "@/components/shop/ProductGridFull"; // Assurez-vous d'avoir ce composant
import { ShopService } from "@/services/shop.service";
import Breadcrumb from "@/components/elements/Breadcrumb";
import { IoApps, IoAppsOutline } from "react-icons/io5";

// Composant interne pour gérer la recherche et l'affichage
function ShopContent() {
    const searchParams = useSearchParams();
    
    // 1. On lit le filtre dans l'URL
    const categoryId = searchParams.get('categoryId') || searchParams.get('category');

    const [products, setProducts] = useState([]);
    const [loading, setLoading] = useState(true);
    const [totalItems, setTotalItems] = useState(0);

    // 2. On charge les produits (filtrés ou non)
    useEffect(() => {
        const fetchProducts = async () => {
            setLoading(true);
            try {
                // Conversion ID
                const catIdNum = categoryId ? Number(categoryId) : undefined;
                
                // Appel API
                const data = await ShopService.getProductsPaginated(0, 12, catIdNum);
                
                const list = data.items || data.data || (Array.isArray(data) ? data : []);
                setProducts(list);
                setTotalItems(data.totalCount || list.length); // Si l'API renvoie le total

            } catch (error) {
                console.error("Erreur shop:", error);
            } finally {
                setLoading(false);
            }
        };

        fetchProducts();
    }, [categoryId]); // Recharger quand categoryId change !

    return (
        <>
            <div className="shop-product-fillter">
                <div className="totall-product">
                    <p>Nous avons trouvé <strong className="text-brand">{products.length}</strong> produits pour vous !</p>
                </div>
                <div className="sort-by-product-area">
                    <div className="sort-by-cover mr-10">
                        <div className="sort-by-product-wrap">
                            <div className="sort-by"><span><IoApps className="mr-5"/>Afficher:</span></div>
                            <div className="sort-by-dropdown-wrap"><span> 12 <i className="fi-rs-angle-small-down"></i></span></div>
                        </div>
                    </div>
                    <div className="sort-by-cover">
                        <div className="sort-by-product-wrap">
                            <div className="sort-by"><span><IoAppsOutline className="mr-5"/>Trier par:</span></div>
                            <div className="sort-by-dropdown-wrap"><span> Nouveauté <i className="fi-rs-angle-small-down"></i></span></div>
                        </div>
                    </div>
                </div>
            </div>

            {loading ? (
                <div className="text-center p-5">Chargement des produits...</div>
            ) : (
                <ProductGridFull products={products} />
            )}

            {/* Pagination (statique pour l'instant) */}
            <div className="pagination-area mt-20 mb-20">
                <nav aria-label="Page navigation example">
                    <ul className="pagination justify-content-start">
                        <li className="page-item active"><Link className="page-link" href="#">1</Link></li>
                        <li className="page-item"><Link className="page-link" href="#">2</Link></li>
                        <li className="page-item"><Link className="page-link" href="#"><i className="fi-rs-arrow-small-right"></i></Link></li>
                    </ul>
                </nav>
            </div>
        </>
    );
}

export default function ShopPage() {
    return (
        <main className="main">
            <Breadcrumb parent="Accueil" sub="Boutique" />
            
            <div className="container mb-30">
                <div className="row">
                    
                    {/* Colonne Principale (Produits) */}
                    <div className="col-lg-4-5">
                        <Suspense fallback={<div>Chargement...</div>}>
                            <ShopContent />
                        </Suspense>
                    </div>

                    {/* Sidebar (Filtres) */}
                    <div className="col-lg-1-5 primary-sidebar sticky-sidebar">
                        <ShopSidebar />
                    </div>

                </div>
            </div>
        </main>
    );
}