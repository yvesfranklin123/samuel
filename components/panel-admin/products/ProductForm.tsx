'use client';

import { useState, useEffect, FormEvent, ChangeEvent, useRef } from 'react';
import { useRouter } from 'next/navigation';
import { ShopService } from '@/services/shop.service';
import { Category, Product } from '@/types/api';
import { MdSave } from 'react-icons/md';

interface ProductFormProps {
    productToEdit?: Product;
}

export default function ProductForm({ productToEdit }: ProductFormProps) {
    const router = useRouter();
    const fileInputRef = useRef<HTMLInputElement>(null);
    const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000';
    
    // États
    const [name, setName] = useState('');
    const [description, setDescription] = useState('');
    const [shortDescription, setShortDescription] = useState('');
    const [price, setPrice] = useState('');
    const [oldPrice, setOldPrice] = useState('');
    const [stock, setStock] = useState('');
    const [sku, setSku] = useState('');
    
    // On ne garde que la Catégorie Principale
    const [categoryId, setCategoryId] = useState(''); 
    const [categories, setCategories] = useState<Category[]>([]);

    // Images
    const [selectedFiles, setSelectedFiles] = useState<FileList | null>(null);
    const [previewUrls, setPreviewUrls] = useState<string[]>([]);
    
    const [isLoading, setIsLoading] = useState(false);
    const [uploadStatus, setUploadStatus] = useState('');

    // 1. Chargement des Catégories
    useEffect(() => {
        const loadData = async () => {
            try {
                const cats = await ShopService.getCategories();
                setCategories(Array.isArray(cats) ? cats : []);
            } catch (e) { console.error(e); }
        };
        loadData();
    }, []);

    // 2. Remplissage si mode Édition
    useEffect(() => {
        if (productToEdit) {
            setName(productToEdit.name || '');
            setDescription(productToEdit.description || '');
            setShortDescription(productToEdit.shortDescription || '');
            setPrice(productToEdit.price?.toString() || '');
            setOldPrice(productToEdit.oldPrice?.toString() || '');
            setSku(productToEdit.sku || '');
            
            // Stock (Gestion du cas null)
            setStock(productToEdit.stockQuantity?.toString() || '0'); 

            if (productToEdit.categoryId) setCategoryId(productToEdit.categoryId.toString());
            
            // Gestion Images pour affichage
            if (productToEdit.imageUrls?.length) {
                setPreviewUrls(productToEdit.imageUrls.map(u => {
                    if (u.startsWith('http') || u.startsWith('data:')) return u;
                    const cleanPath = u.replace(/\\/g, '/');
                    return `${API_BASE_URL}/${cleanPath.startsWith('/') ? cleanPath.substring(1) : cleanPath}`;
                }));
            }
        }
    }, [productToEdit, API_BASE_URL]);

    const handleImageChange = (e: ChangeEvent<HTMLInputElement>) => {
        if (e.target.files?.length) {
            setSelectedFiles(e.target.files);
            const urls = Array.from(e.target.files).map(f => URL.createObjectURL(f));
            setPreviewUrls(urls);
        }
    };

    const handleSubmit = async (e: FormEvent) => {
        e.preventDefault();
        setIsLoading(true);
        setUploadStatus('Sauvegarde du produit...');

        try {
            // ÉTAPE 1 : Données Texte
            const productData = new FormData();
            productData.append('Name', name);
            productData.append('Description', description);
            productData.append('ShortDescription', shortDescription || description.slice(0, 100));
            productData.append('Price', price);
            if (oldPrice) productData.append('OldPrice', oldPrice);
            
            productData.append('CategoryId', categoryId); // Juste la catégorie
            productData.append('StockQuantity', stock); 
            if (sku) productData.append('Sku', sku);
            
            productData.append('IsPublished', 'true');
            productData.append('IsAvailable', 'true');

            let productId = productToEdit?.id;

            if (productToEdit) {
                productData.append('Id', productToEdit.id);
                await ShopService.updateProduct(productToEdit.id, productData);
            } else {
                const newProduct = await ShopService.createProduct(productData);
                productId = newProduct.id; 
            }

            // ÉTAPE 2 : Envoi Images (si nouvelles images sélectionnées)
            if (productId && selectedFiles && selectedFiles.length > 0) {
                setUploadStatus(`Envoi des ${selectedFiles.length} images...`);
                
                for (let i = 0; i < selectedFiles.length; i++) {
                    const file = selectedFiles[i];
                    const imgFormData = new FormData();
                    imgFormData.append('ProductId', productId);
                    imgFormData.append('Url', file); 
                    imgFormData.append('IsMain', i === 0 ? 'true' : 'false');
                    imgFormData.append('Title', file.name);

                    await ShopService.addProductImage(imgFormData);
                }
            }

            alert("Produit sauvegardé avec succès !");
            router.push('/panel-admin/products/');

        } catch (error: any) {
            console.error("Erreur:", error);
            const msg = error.response?.data?.title || error.message;
            alert(`Erreur : ${msg}`);
        } finally {
            setIsLoading(false);
            setUploadStatus('');
        }
    };

    return (
        <form onSubmit={handleSubmit}>
            <div className="row">
                <div className="col-lg-8">
                    <div className="card mb-4">
                        <div className="card-header"><h4>Détails Produit</h4></div>
                        <div className="card-body">
                            <div className="mb-4">
                                <label className="form-label">Nom *</label>
                                <input type="text" className="form-control" required value={name} onChange={e => setName(e.target.value)} />
                            </div>
                            <div className="mb-4">
                                <label className="form-label">Description</label>
                                <textarea className="form-control" rows={4} value={description} onChange={e => setDescription(e.target.value)}></textarea>
                            </div>
                            <div className="row">
                                <div className="col-lg-6">
                                    <label className="form-label">Prix (FCFA) *</label>
                                    <input type="number" className="form-control" required value={price} onChange={e => setPrice(e.target.value)} />
                                </div>
                                <div className="col-lg-6">
                                    <label className="form-label">Prix Promo</label>
                                    <input type="number" className="form-control" value={oldPrice} onChange={e => setOldPrice(e.target.value)} />
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className="card mb-4">
                        <div className="card-header"><h4>Images</h4></div>
                        <div className="card-body">
                            <div className="input-upload">
                                <img src="/admin-assets/imgs/theme/upload.svg" alt="" />
                                <input className="form-control" type="file" multiple accept="image/*" onChange={handleImageChange} ref={fileInputRef} />
                            </div>
                            {previewUrls.length > 0 && (
                                <div className="d-flex flex-wrap mt-3 gap-2">
                                    {previewUrls.map((url, idx) => (
                                        <img key={idx} src={url} alt="Preview" style={{width:'80px', height:'80px', objectFit:'cover', borderRadius:'5px'}} />
                                    ))}
                                </div>
                            )}
                        </div>
                    </div>
                </div>

                <div className="col-lg-4">
                    <div className="card mb-4">
                        <div className="card-header"><h4>Organisation</h4></div>
                        <div className="card-body">
                            <div className="mb-3">
                                <label className="form-label">Catégorie *</label>
                                <select className="form-select" required value={categoryId} onChange={e => setCategoryId(e.target.value)}>
                                    <option value="">Choisir...</option>
                                    {categories.map(c => <option key={c.id} value={c.id}>{c.name}</option>)}
                                </select>
                            </div>

                            <div className="mb-3">
                                <label className="form-label fw-bold text-success">Stock Initial *</label>
                                <input type="number" className="form-control" required value={stock} onChange={e => setStock(e.target.value)} />
                            </div>
                            
                            <hr/>
                            <button type="submit" className="btn btn-primary w-100" disabled={isLoading}>
                                {isLoading ? (uploadStatus || 'Traitement...') : <><MdSave className="me-1"/> Sauvegarder</>}
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </form>
    );
}