'use client';
import { useState, useEffect } from 'react';
import Link from 'next/link';
import { ShopService } from '@/services/shop.service';
import { Product } from '@/types/api';
import { IoClose } from 'react-icons/io5';
import ProductImageSlider from './ProductImageSlider'; // On réutilise le slider

// Props pour contrôler l'ouverture depuis un parent (ou via Context)
interface QuickViewProps {
    productId: string | null;
    onClose: () => void;
}

export default function QuickViewModal({ productId, onClose }: QuickViewProps) {
    const [product, setProduct] = useState<Product | null>(null);
    const [images, setImages] = useState<string[]>([]);
    const [loading, setLoading] = useState(false);

    useEffect(() => {
        if (productId) {
            loadProductData(productId);
        }
    }, [productId]);

    const loadProductData = async (id: string) => {
        setLoading(true);
        try {
            // 1. Récupérer les infos du produit
            const productData = await ShopService.getProductById(id);
            setProduct(productData);

            // 2. Récupérer les images via l'API spécifique (comme tu l'as demandé)
            // Si productData contient déjà imageUrls, on peut les utiliser, sinon on appelle l'API
            if (productData.imageUrls && productData.imageUrls.length > 0) {
                setImages(productData.imageUrls);
            } else {
                const imagesData = await ShopService.getProductImages(id);
                // On suppose que l'API renvoie un tableau d'objets { url: string } ou directement des strings
                // Adapte ce map selon le retour exact de ton API
                const urls = Array.isArray(imagesData) ? imagesData.map((img: any) => img.url || img) : [];
                setImages(urls);
            }
        } catch (error) {
            console.error("Erreur QuickView", error);
        } finally {
            setLoading(false);
        }
    };

    if (!productId) return null;

    return (
        <>
            <div className="modal fade show custom-modal" style={{ display: 'block', paddingRight: '17px', backgroundColor: 'rgba(0,0,0,0.5)' }}>
                <div className="modal-dialog">
                    <div className="modal-content">
                        <button type="button" className="btn-close" onClick={onClose}></button>
                        
                        <div className="modal-body">
                            {loading || !product ? (
                                <div className="text-center py-5">Chargement des détails...</div>
                            ) : (
                                <div className="row">
                                    <div className="col-md-6 col-sm-12 col-xs-12 mb-md-0 mb-sm-5">
                                        <div className="detail-gallery">
                                            {/* On passe les images récupérées par l'API */}
                                            <ProductImageSlider images={images} />
                                        </div>
                                    </div>
                                    <div className="col-md-6 col-sm-12 col-xs-12">
                                        <div className="detail-info pr-30 pl-30">
                                            <h3 className="title-detail">
                                                <Link href={`/shop/product-right/${product.id}`} className="text-heading">
                                                    {product.name}
                                                </Link>
                                            </h3>
                                            
                                            <div className="clearfix product-price-cover">
                                                <div className="product-price primary-color float-left">
                                                    <span className="current-price text-brand">${product.price}</span>
                                                    {product.oldPrice && (
                                                        <span className="old-price font-md ml-15">${product.oldPrice}</span>
                                                    )}
                                                </div>
                                            </div>
                                            
                                            <div className="detail-extralink mb-30">
                                                <div className="product-extra-link2">
                                                    <button type="submit" className="button button-add-to-cart">
                                                        <i className="fi-rs-shopping-cart"></i> Add to cart
                                                    </button>
                                                </div>
                                            </div>
                                            
                                            <div className="font-xs">
                                                <ul>
                                                    <li className="mb-5">Vendor: <span className="text-brand">Acropole</span></li>
                                                    <li className="mb-5">Category: <span className="text-brand">{product.categoryName}</span></li>
                                                </ul>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            )}
                        </div>
                    </div>
                </div>
            </div>
            {/* Overlay pour fermer au clic dehors */}
            <div className="modal-backdrop fade show" onClick={onClose}></div>
        </>
    );
}