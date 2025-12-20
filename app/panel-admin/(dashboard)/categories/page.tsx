'use client';

import { useState, useEffect, useCallback } from "react";
import CategoryForm from "@/components/panel-admin/categories/CategoryForm";
import CategoryList from "@/components/panel-admin/categories/CategoryList";
import { ShopService } from "@/services/shop.service";

// Interface unifiée pour l'affichage
export interface DisplayCategory {
    id: number;
    name: string;
    description?: string;
    // On vérifie le nom exact retourné par ton API pour l'image (souvent 'imageUrl', 'pictureUrl', ou 'img')
    imageUrl?: string; 
    pictureUrl?: string; // Cas où l'API utilise ce nom
    isSubCategory: boolean;
    parentId?: number;
}

export default function CategoriesPage() {
    const [displayData, setDisplayData] = useState<DisplayCategory[]>([]);
    const [loading, setLoading] = useState(true);
    
    // État pour stocker l'élément qu'on veut modifier
    const [editingItem, setEditingItem] = useState<DisplayCategory | null>(null);

    const fetchData = useCallback(async () => {
        setLoading(true);
        try {
            const [parentsData, subsData] = await Promise.all([
                ShopService.getCategories(),
                ShopService.getSubCategories()
            ]);

            const parents = Array.isArray(parentsData) ? parentsData : [];
            const subs = Array.isArray(subsData) ? subsData : [];

            const formattedParents = parents.map((p: any) => ({
                ...p,
                isSubCategory: false
            }));

            const formattedSubs = subs.map((s: any) => ({
                ...s,
                isSubCategory: true,
                parentId: s.categoryId // Adapter selon ton API
            }));

            setDisplayData([...formattedParents, ...formattedSubs]);
        } catch (error) {
            console.error("Erreur chargement:", error);
        } finally {
            setLoading(false);
        }
    }, []);

    useEffect(() => {
        fetchData();
    }, [fetchData]);

    // Fonction appelée quand on clique sur le crayon dans la liste
    const handleEditClick = (item: DisplayCategory) => {
        setEditingItem(item);
        // Optionnel : Scroller vers le haut pour voir le formulaire
        window.scrollTo({ top: 0, behavior: 'smooth' });
    };

    // Fonction appelée quand le formulaire a fini (succès ou annulation)
    const handleFormSubmitOrCancel = () => {
        setEditingItem(null); // On quitte le mode édition
        fetchData();          // On recharge la liste
    };

    return (
        <section className="content-main">
            <div className="content-header">
                <div>
                    <h2 className="content-title card-title">Catégories</h2>
                    <p>Gestion des catégories et sous-catégories</p>
                </div>
            </div>

            <div className="card">
                <div className="card-body">
                    <div className="row">
                        {/* Formulaire : On lui passe l'item à modifier */}
                        <CategoryForm 
                            itemToEdit={editingItem} 
                            onSuccess={handleFormSubmitOrCancel} 
                            onCancel={() => setEditingItem(null)}
                        />

                        {/* Liste : On lui passe la fonction d'édition */}
                        <CategoryList 
                            data={displayData} 
                            loading={loading} 
                            onRefresh={fetchData} 
                            onEdit={handleEditClick} 
                        />
                    </div>
                </div>
            </div>
        </section>
    );
}