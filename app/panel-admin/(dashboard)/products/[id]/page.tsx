'use client';

import { useEffect, useState, use } from "react"; // Import de 'use' obligatoire en Next.js 15
import Link from "next/link";
import { ShopService } from "@/services/shop.service";
import ProductForm from "@/components/panel-admin/products/ProductForm";
import { Product } from "@/types/api";

// Typage correct pour Next.js 15
interface PageProps {
    params: Promise<{ id: string }>;
}

export default function EditProductPage({ params }: PageProps) {
    // 1. On déballe la Promise params avec use()
    const { id } = use(params);

    const [product, setProduct] = useState<Product | null>(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchProduct = async () => {
            if (!id) return;
            
            try {
                // On utilise l'ID récupéré via use()
                const data = await ShopService.getProductById(id);
                setProduct(data);
            } catch (error) {
                console.error("Erreur chargement produit:", error);
            } finally {
                setLoading(false);
            }
        };
        fetchProduct();
    }, [id]); // Dépendance sur 'id' (qui est une string maintenant) et non params.id

    if (loading) return <div className="p-5 text-center">Chargement...</div>;
    
    if (!product) return (
        <div className="p-5 text-center">
            <h4 className="text-danger">Produit introuvable</h4>
            <Link href="/panel-admin/products/list-2" className="btn btn-primary mt-3">
                Retour à la liste
            </Link>
        </div>
    );

    return (
        <section className="content-main">
            <div className="row">
                <div className="col-9">
                    <div className="content-header">
                        <h2 className="content-title">Modifier le produit</h2>
                        <div>
                            <Link href="/panel-admin/products/" className="btn btn-light rounded font-sm mr-5 text-body hover-up">
                                Retour à la liste
                            </Link>
                        </div>
                    </div>
                </div>
                
                <div className="col-lg-12">
                    {/* On passe le produit chargé au formulaire */}
                    <ProductForm productToEdit={product} />
                </div>
            </div>
        </section>
    );
}