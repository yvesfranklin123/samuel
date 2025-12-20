'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { ShopService } from '@/services/shop.service';
import { getProductImage, formatPrice } from '@/lib/product-helper'; // Import du helper
import { IoPencil, IoTrash, IoEye } from "react-icons/io5";

export default function ProductListView() {
    const [products, setProducts] = useState<any[]>([]);
    const [loading, setLoading] = useState(true);

    // Chargement des données
    useEffect(() => {
        const fetchProducts = async () => {
            try {
                setLoading(true);
                // On récupère tout ou paginé (ici 50 pour l'exemple)
                const data = await ShopService.getProductsPaginated(0, 50);
                const list = data.items || data.data || (Array.isArray(data) ? data : []);
                setProducts(list);
            } catch (error) {
                console.error("Erreur admin produits:", error);
            } finally {
                setLoading(false);
            }
        };
        fetchProducts();
    }, []);

    const handleDelete = async (id: string) => {
        if (confirm("Voulez-vous vraiment supprimer ce produit ?")) {
            try {
                await ShopService.deleteProduct(id);
                setProducts(products.filter(p => p.id !== id));
            } catch (error) {
                alert("Erreur lors de la suppression");
            }
        }
    };

    if (loading) return <div className="p-4 text-center">Chargement des produits...</div>;

    return (
        <div className="card-body">
            <div className="table-responsive">
                <table className="table table-hover">
                    <thead>
                        <tr>
                            <th>#ID</th>
                            <th>Image</th>
                            <th>Nom du produit</th>
                            <th>Prix</th>
                            <th>Stock</th>
                            <th>Catégorie</th>
                            <th className="text-end">Action</th>
                        </tr>
                    </thead>
                    <tbody>
                        {products.map((item, index) => {
                            // Utilisation du helper pour l'image
                            const imgUrl = getProductImage(item);
                            
                            return (
                                <tr key={item.id || index}>
                                    <td>{index + 1}</td>
                                    <td>
                                        <div className="left">
                                            <img 
                                                src={imgUrl} 
                                                className="img-sm img-thumbnail" 
                                                alt="Item" 
                                                style={{width: '50px', height: '50px', objectFit: 'cover'}}
                                            />
                                        </div>
                                    </td>
                                    <td>
                                        <h6 className="mb-0 title">
                                            <Link href={`/panel-admin/products/${item.id}`}>{item.name}</Link>
                                        </h6>
                                        <small className="text-muted">ID: {item.id?.substring(0, 8)}...</small>
                                    </td>
                                    <td>{formatPrice(item.price)}</td>
                                    <td>
                                        <span className={`badge rounded-pill ${item.stockQuantity > 0 ? 'alert-success' : 'alert-danger'}`}>
                                            {item.stockQuantity > 0 ? item.stockQuantity : 'Rupture'}
                                        </span>
                                    </td>
                                    <td>
                                        {item.category?.name || item.CategoryName || 'Non classé'}
                                    </td>
                                    <td className="text-end">
                                        <Link href={`/panel-admin/products/edit/${item.id}`} className="btn btn-sm btn-brand rounded font-sm mt-15 mr-5">
                                            <IoPencil />
                                        </Link>
                                        <button 
                                            onClick={() => handleDelete(item.id)} 
                                            className="btn btn-sm btn-light rounded font-sm mt-15"
                                        >
                                            <IoTrash style={{color: 'red'}} />
                                        </button>
                                    </td>
                                </tr>
                            );
                        })}
                    </tbody>
                </table>
            </div>
        </div>
    );
}