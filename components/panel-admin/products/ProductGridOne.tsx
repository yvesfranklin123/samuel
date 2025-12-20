'use client';

import Link from "next/link";
import { MdEdit, MdDeleteForever, MdImageNotSupported } from "react-icons/md";
import { Product } from "@/types/api";
import { ShopService } from "@/services/shop.service";

interface ProductGridOneProps {
    data: Product[];
}

export default function ProductGridOne({ data }: ProductGridOneProps) {
    const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000';

    const handleDelete = async (id: string) => {
        if(confirm("Supprimer ce produit ?")) {
            try {
                await ShopService.deleteProduct(id);
                window.location.reload(); 
            } catch (e) {
                console.error(e);
                alert("Erreur");
            }
        }
    };

    // Helper Image Corrigé (Windows path + Base URL)
    const getImageSrc = (item: any) => {
        const images = item.imageUrls || item.ImageUrls;
        if (images && images.length > 0) {
             let url = images[0];
             if (!url) return null;
             if (url.startsWith('http') || url.startsWith('data:')) return url;
             
             url = url.replace(/\\/g, '/'); // Remplacement antislash
             const cleanPath = url.startsWith('/') ? url : `/${url}`;
             return `${API_BASE_URL}${cleanPath}`;
        }
        return null;
    };

    return (
        <div className="row">
            {data.map((item: any) => {
                const imgSrc = getImageSrc(item);
                const stock = Number(item.stockQuantity ?? item.StockQuantity ?? 0);

                return (
                    <div className="col-xl-3 col-lg-4 col-md-6" key={item.id || item.Id}>
                        <div className="card card-product-grid">
                            <Link href={`/panel-admin/products/edit/${item.id || item.Id}`} className="img-wrap" style={{height: '200px', display:'block'}}> 
                                {imgSrc ? (
                                    <img 
                                        src={imgSrc} 
                                        alt={item.name || item.Name} 
                                        style={{objectFit: 'cover', height: '100%', width: '100%'}} 
                                        onError={(e) => { e.currentTarget.style.display='none'; }}
                                    />
                                ) : (
                                    <div className="d-flex align-items-center justify-content-center bg-light h-100">
                                        <MdImageNotSupported size={40} className="text-muted"/>
                                    </div>
                                )}
                            </Link>
                            
                            <div className="info-wrap">
                                <div className="dropdown float-end">
                                    <Link href={`/panel-admin/products/edit/${item.id || item.Id}`} className="btn btn-sm btn-brand rounded">
                                        <MdEdit />
                                    </Link>
                                    <button onClick={() => handleDelete(item.id || item.Id)} className="btn btn-sm btn-light rounded ms-2">
                                        <MdDeleteForever className="text-danger"/>
                                    </button>
                                </div>
                                <Link href="#" className="title text-truncate">{item.name || item.Name}</Link>
                                <div className="price mt-1">{item.price || item.Price} FCFA</div>
                                
                                {/* Affichage Stock */}
                                <div className="mt-2">
                                    {stock > 0 ? (
                                        <span className="badge bg-success">En stock ({stock})</span>
                                    ) : (
                                        <span className="badge bg-danger">Rupture</span>
                                    )}
                                </div>
                            </div>
                        </div>
                    </div>
                );
            })}
        </div>
    );
}