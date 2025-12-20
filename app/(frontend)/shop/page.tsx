'use client';

import { useState, useEffect } from "react";
import { useSearchParams } from "next/navigation"; // 1. Import nécessaire
import ProductGridFull from "@/components/shop/ProductGridFull";
import ShopSidebar from "@/components/shop/ShopSidebar"; // Ou HomeSidebar selon votre choix
import { ShopService } from "@/services/shop.service";

export default function ShopGridRight() {
    const searchParams = useSearchParams();
    // 2. On récupère l'ID dans l'URL (ex: ?category=3 ou ?categoryId=3)
    const categoryId = searchParams.get('category') || searchParams.get('categoryId');

    const [products, setProducts] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchProducts = async () => {
            setLoading(true);
            try {
                // 3. On passe l'ID à l'API (converti en nombre)
                const catIdNumber = categoryId ? Number(categoryId) : undefined;
                
                const data = await ShopService.getProductsPaginated(0, 12, catIdNumber);
                const list = data.items || data.data || (Array.isArray(data) ? data : []);
                setProducts(list);
            } catch (error) {
                console.error(error);
            } finally {
                setLoading(false);
            }
        };

        fetchProducts();
    }, [categoryId]); // 4. On recharge quand l'URL change !

    return (
        <section className="mt-50 mb-50">
            <div className="container">
                <div className="row flex-row-reverse">
                    <div className="col-lg-9">
                        {loading ? <div className="text-center p-5">Chargement...</div> : <ProductGridFull products={products} />}
                    </div>
                    <div className="col-lg-3 primary-sidebar sticky-sidebar">
                        <ShopSidebar />
                    </div>
                </div>
            </div>
        </section>
    );
}