'use client';

import Link from "next/link";
import ProductForm from "@/components/panel-admin/products/ProductForm";

export default function CreateProductPage() {
    return (
        <section className="content-main">
            <div className="row">
                <div className="col-9">
                    <div className="content-header">
                        <h2 className="content-title">Ajouter un nouveau produit</h2>
                        <div>
                            <Link href="/panel-admin/products/" className="btn btn-light rounded font-sm mr-5 text-body hover-up">
                                Retour à la liste
                            </Link>
                        </div>
                    </div>
                </div>
                
                <div className="col-lg-12">
                    {/* Intégration du composant Formulaire */}
                    <ProductForm />
                </div>
            </div>
        </section>
    );
}