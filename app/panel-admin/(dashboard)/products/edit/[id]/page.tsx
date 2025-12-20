'use client';

import { useEffect, useState, use } from "react"; // Ajout de 'use'
import Link from "next/link";
import { ShopService } from "@/services/shop.service";
import ProductForm from "@/components/panel-admin/products/ProductForm";
import { Product } from "@/types/api";

// On définit le type des props pour Next.js 15
interface PageProps {
    params: Promise<{ id: string }>;
}

export default function EditProductPage({ params }: PageProps) {
    // 1. Déballage des paramètres avec use() (Spécifique Next.js 15)
    const { id } = use(params);

    const [product, setProduct] = useState<Product | null>(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchProduct = async () => {
            try {
                // On utilise 'id' récupéré via use(), pas params.id directement
                const data = await ShopService.getProductById(id);
                setProduct(data);
            } catch (error) {
                console.error("Erreur chargement produit:", error);
                // Pas d'alerte bloquante ici, on gère l'affichage en bas
            } finally {
                setLoading(false);
            }
        };
        
        if (id) {
            fetchProduct();
        }
    }, [id]);

    if (loading) return <div className="p-5 text-center">Chargement des données du produit...</div>;
    
    // Si produit non trouvé ou erreur 404
    if (!product) return (
        <div className="p-5 text-center">
            <h4 className="text-danger">Produit introuvable</h4>
            <Link href="/panel-admin/products/" className="btn btn-primary mt-3">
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
                    <ProductForm productToEdit={product} />
                </div>
            </div>
        </section>
    );
}