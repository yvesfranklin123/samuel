'use client';

import { useState, useEffect, use } from "react";
import { ShopService } from "@/services/shop.service";
import ProductDetails from "@/components/shop/ProductDetails"; // Assure-toi que ce fichier existe (voir étape suivante)
import Breadcrumb from "@/components/elements/Breadcrumb";

// Interface pour Next.js 15
interface PageProps {
    params: Promise<{ id: string }>;
}

export default function ProductDetailsPage({ params }: PageProps) {
    // Déballage des paramètres pour Next.js 15
    const { id } = use(params);

    const [product, setProduct] = useState<any>(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const loadProduct = async () => {
            if (!id) return;
            try {
                setLoading(true);
                const data = await ShopService.getProductById(id);
                setProduct(data);
            } catch (error) {
                console.error("Erreur chargement produit:", error);
            } finally {
                setLoading(false);
            }
        };
        loadProduct();
    }, [id]);

    if (loading) return <div className="container mt-50 mb-50 text-center"><h3>Chargement du produit...</h3></div>;
    
    if (!product) return <div className="container mt-50 mb-50 text-center"><h3>Produit introuvable.</h3></div>;

    return (
        <main className="main">
            <Breadcrumb parent="Boutique" sub={product.name} />
            <div className="container mb-30">
                <div className="row">
                    <div className="col-lg-12 m-auto">
                        <ProductDetails product={product} />
                    </div>
                </div>
            </div>
        </main>
    );
}