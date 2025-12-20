'use client';

import { useState, useEffect, useCallback } from "react";
import Link from "next/link";
import ProductListView from "@/components/panel-admin/products/ProductListView";
import Pagination from "@/components/panel-admin/Pagination";
import { ShopService } from "@/services/shop.service";
import { Product } from "@/types/api";

export default function ProductListPage() {
    const [products, setProducts] = useState<Product[]>([]);
    const [loading, setLoading] = useState(true);

    const fetchProducts = useCallback(async () => {
        setLoading(true);
        try {
            const data = await ShopService.getProductsPaginated(0, 10);
            // Sécurisation : on vérifie si c'est 'items', 'data', ou le tableau direct
            const list = data.items || data.data || (Array.isArray(data) ? data : []);
            setProducts(list);
        } catch (error) {
            console.error("Erreur chargement liste:", error);
        } finally {
            setLoading(false);
        }
    }, []);

    useEffect(() => {
        fetchProducts();
    }, [fetchProducts]);

    return (
        <section className="content-main">
            <div className="content-header">
                <div>
                    <h2 className="content-title card-title">Liste des Produits</h2>
                    <p>Vue détaillée du stock</p>
                </div>
                <div>
                    <Link href="#" className="btn btn-light rounded font-md me-2">Export</Link>
                    <Link href="#" className="btn btn-light rounded font-md me-2">Import</Link>
                    {/* Lien corrigé vers la page de création */}
                    <Link href="/panel-admin/products/create" className="btn btn-primary btn-sm rounded">Créer nouveau</Link>
                </div>
            </div>

            {loading ? (
                <div className="p-5 text-center">Chargement des produits...</div>
            ) : (
                <ProductListView data={products} onRefresh={fetchProducts} />
            )}
            
            <Pagination />
        </section>
    );
}