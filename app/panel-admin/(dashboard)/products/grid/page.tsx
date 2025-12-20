'use client';

import { useState, useEffect } from "react";
import Link from "next/link";
import ProductGridOne from "@/components/panel-admin/products/ProductGridOne"; 
import Pagination from "@/components/panel-admin/Pagination";
import { ShopService } from "@/services/shop.service";
import { Product } from "@/types/api";

export default function ProductGridPage() {
    const [products, setProducts] = useState<Product[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchProducts = async () => {
            try {
                const data = await ShopService.getProductsPaginated(0, 12);
                // Sécurisation des données
                const list = data.items || data.data || (Array.isArray(data) ? data : []);
                setProducts(list);
            } catch (error) {
                console.error(error);
            } finally {
                setLoading(false);
            }
        };
        fetchProducts();
    }, []);

    return (
        <section className="content-main">
            <div className="content-header">
                <div>
                    <h2 className="content-title card-title">Grille Produits</h2>
                    <p>Gestion du catalogue</p>
                </div>
                <div>
                    <Link href="#" className="btn btn-light rounded font-md me-2">Export</Link>
                    <Link href="#" className="btn btn-light rounded font-md me-2">Import</Link>
                    <Link href="/panel-admin/products/create" className="btn btn-primary btn-sm rounded">Créer nouveau</Link>
                </div>
            </div>

            {loading ? (
                <div className="text-center p-5">Chargement...</div>
            ) : (
                // On passe les produits au composant Grid
                <ProductGridOne data={products} />
            )}
            
            <Pagination />
        </section>
    );
}