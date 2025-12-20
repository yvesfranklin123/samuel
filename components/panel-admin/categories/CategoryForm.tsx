'use client';

import { useState, FormEvent, useRef, useEffect } from 'react';
import { ShopService } from '@/services/shop.service';
import { DisplayCategory } from '@/app/panel-admin/(dashboard)/categories/page';

interface CategoryFormProps {
    itemToEdit: DisplayCategory | null; // L'élément à modifier (ou null)
    onSuccess: () => void;
    onCancel: () => void;
}

export default function CategoryForm({ itemToEdit, onSuccess, onCancel }: CategoryFormProps) {
    const [name, setName] = useState('');
    const [description, setDescription] = useState('');
    const [parentId, setParentId] = useState<string>('');
    const [imageFile, setImageFile] = useState<File | null>(null);
    const [isLoading, setIsLoading] = useState(false);
    
    const fileInputRef = useRef<HTMLInputElement>(null);

    // EFFET : Remplir le formulaire quand on clique sur "Modifier"
    useEffect(() => {
        if (itemToEdit) {
            setName(itemToEdit.name);
            setDescription(itemToEdit.description || '');
            // Si c'est une sous-catégorie, on remplit l'ID du parent
            setParentId(itemToEdit.parentId ? itemToEdit.parentId.toString() : '');
        } else {
            // Si on n'édite rien, on vide les champs
            resetForm();
        }
    }, [itemToEdit]);

    const resetForm = () => {
        setName('');
        setDescription('');
        setParentId('');
        setImageFile(null);
        if (fileInputRef.current) fileInputRef.current.value = "";
    };

    const handleSubmit = async (e: FormEvent) => {
        e.preventDefault();
        setIsLoading(true);

        try {
            const formData = new FormData();
            
            // --- Préparation des Données ---
            formData.append('Name', name);
            formData.append('Description', description);
            
            if (imageFile) {
                formData.append('ImageUrl', imageFile); 
            }

            // --- LOGIQUE CREATE vs UPDATE ---
            
            if (itemToEdit) {
                // === MODE MODIFICATION (PUT) ===
                if (itemToEdit.isSubCategory) {
                    // Update Sous-Catégorie
                    // Note: Vérifiez si l'API Update SubCategory demande le CategoryId (Parent)
                    if (parentId) formData.append('CategoryId', parentId);
                    await ShopService.updateSubCategory(itemToEdit.id, formData);
                } else {
                    // Update Catégorie Principale
                    await ShopService.updateCategory(itemToEdit.id, formData);
                }
                alert("Modification réussie !");

            } else {
                // === MODE CRÉATION (POST) ===
                if (parentId && parentId.trim() !== "") {
                    // Création Sous-Catégorie
                    formData.append('CategoryId', parentId); 
                    await ShopService.createSubCategory(formData);
                } else {
                    // Création Catégorie Principale
                    await ShopService.createCategory(formData);
                }
                alert("Création réussie !");
            }
            
            resetForm();
            onSuccess(); // Rafraîchir la page parente

        } catch (error: any) {
            console.error("Erreur API:", error);
            const msg = error.response?.data?.title || error.message || "Erreur inconnue";
            alert(`Erreur : ${msg}`);
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <div className="col-md-3">
            <div className={`card shadow-sm ${itemToEdit ? 'border-primary' : ''}`}>
                <div className="card-body">
                    <h5 className={`mb-4 ${itemToEdit ? 'text-primary' : ''}`}>
                        {itemToEdit ? `Modifier : ${itemToEdit.name}` : 'Ajouter une catégorie'}
                    </h5>
                    
                    <form onSubmit={handleSubmit}>
                        <div className="mb-4">
                            <label htmlFor="category_name" className="form-label">Nom *</label>
                            <input 
                                type="text" 
                                required
                                placeholder="Ex: Fruits" 
                                className="form-control" 
                                id="category_name" 
                                value={name}
                                onChange={(e) => setName(e.target.value)}
                            />
                        </div>
                        
                        <div className="mb-4">
                            <label htmlFor="category_parent" className="form-label">ID Parent (Optionnel)</label>
                            <input 
                                type="number" 
                                placeholder="Laisser vide si principal" 
                                className="form-control" 
                                id="category_parent" 
                                value={parentId}
                                onChange={(e) => setParentId(e.target.value)}
                                // On empêche de changer le parent en mode édition si l'API ne le supporte pas facilement
                                // ou pour simplifier la logique pour l'instant.
                            />
                            <small className="text-muted d-block mt-1">
                                ID {'>'} 0 = Sous-catégorie.
                            </small>
                        </div>

                        <div className="mb-4">
                            <label className="form-label">Description</label>
                            <textarea 
                                placeholder="Description..." 
                                className="form-control"
                                rows={2}
                                value={description}
                                onChange={(e) => setDescription(e.target.value)}
                            ></textarea>
                        </div>

                        <div className="mb-4">
                            <label className="form-label">Image</label>
                            <input 
                                type="file" 
                                className="form-control" 
                                accept="image/*"
                                ref={fileInputRef}
                                onChange={(e) => setImageFile(e.target.files ? e.target.files[0] : null)}
                            />
                            {itemToEdit && !imageFile && (
                                <small className="text-muted">Laisser vide pour garder l'image actuelle.</small>
                            )}
                        </div>

                        <div className="d-grid gap-2">
                            <button type="submit" className={`btn ${itemToEdit ? 'btn-warning' : 'btn-primary'}`} disabled={isLoading}>
                                {isLoading ? 'Chargement...' : (itemToEdit ? 'Mettre à jour' : 'Créer')}
                            </button>
                            
                            {itemToEdit && (
                                <button type="button" className="btn btn-light border" onClick={onCancel}>
                                    Annuler
                                </button>
                            )}
                        </div>
                    </form>
                </div>
            </div>
        </div>
    );
}