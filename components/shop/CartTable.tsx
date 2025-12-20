'use client';

import Link from 'next/link';
import { IoTrashOutline, IoRefreshOutline, IoArrowBackOutline } from "react-icons/io5";
import { useBasket } from '@/contexts/BasketContext';

// URL de base pour les images (au cas où elles sont relatives)
const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000';

export default function CartTable() {
    const { basketItems, removeFromBasket, updateQuantity, refreshBasket, loading } = useBasket();

    // Helper pour afficher l'image correctement
    const getImgUrl = (url: string) => {
        if (!url) return "/assets/imgs/shop/product-1-1.jpg";
        if (url.startsWith('http') || url.startsWith('data:')) return url;
        // Nettoyage de l'URL pour éviter les doubles slashs
        return `${API_BASE_URL}/${url.replace(/\\/g, '/').replace('~', '').replace(/^\//, '')}`;
    };

    if (loading && basketItems.length === 0) return <p className="text-center p-5">Chargement du panier...</p>;
    if (basketItems.length === 0) return <p className="text-center p-5">Votre panier est vide.</p>;

    return (
        <>
            <div className="table-responsive shopping-summery">
                <table className="table table-wishlist">
                    <thead>
                        <tr className="main-heading">
                            <th className="custome-checkbox start pl-30">
                                <input className="form-check-input" type="checkbox" />
                            </th>
                            <th scope="col" colSpan={2}>Produit</th>
                            <th scope="col">Prix Unitaire</th>
                            <th scope="col">Quantité</th>
                            <th scope="col">Sous-total</th>
                            <th scope="col" className="end">Supprimer</th>
                        </tr>
                    </thead>
                    <tbody>
                        {basketItems.map(item => {
                            // Le contexte nous garantit que price et quantity sont des nombres valides
                            const subTotal = item.price * item.quantity;

                            return (
                                <tr className="pt-30" key={item.id}>
                                    <td className="custome-checkbox pl-30">
                                        <input className="form-check-input" type="checkbox" />
                                    </td>
                                    
                                    {/* IMAGE DU PRODUIT */}
                                    <td className="image product-thumbnail pt-40">
                                        <img 
                                            src={getImgUrl(item.image)} 
                                            alt={item.name} 
                                            style={{maxWidth:'80px', maxHeight:'80px', objectFit:'cover'}}
                                        />
                                    </td>
                                    
                                    {/* NOM DU PRODUIT */}
                                    <td className="product-des product-name">
                                        <h6 className="mb-5">
                                            <Link className="product-name mb-10 text-heading" href={`/shop/product-right/${item.productId}`}>
                                                {item.name}
                                            </Link>
                                        </h6>
                                    </td>
                                    
                                    {/* PRIX UNITAIRE */}
                                    <td className="price" data-title="Price">
                                        <h4 className="text-body">{item.price.toLocaleString()} FCFA</h4>
                                    </td>
                                    
                                    {/* QUANTITÉ (+/-) */}
                                    <td className="text-center detail-info" data-title="Stock">
                                        <div className="detail-extralink mr-15">
                                            <div className="detail-qty border radius">
                                                <a onClick={() => updateQuantity(item.id, item.quantity - 1)} className="qty-down cursor-pointer">
                                                    <i className="fi-rs-angle-small-down"></i>
                                                </a>
                                                <input type="text" className="qty-val" value={item.quantity} readOnly />
                                                <a onClick={() => updateQuantity(item.id, item.quantity + 1)} className="qty-up cursor-pointer">
                                                    <i className="fi-rs-angle-small-up"></i>
                                                </a>
                                            </div>
                                        </div>
                                    </td>
                                    
                                    {/* SOUS-TOTAL LIGNE */}
                                    <td className="price" data-title="Price">
                                        <h4 className="text-brand">{subTotal.toLocaleString()} FCFA</h4>
                                    </td>
                                    
                                    {/* BOUTON SUPPRIMER */}
                                    <td className="action text-center" data-title="Remove">
                                        <button onClick={() => removeFromBasket(item.id)} className="text-body btn-reset">
                                            <IoTrashOutline />
                                        </button>
                                    </td>
                                </tr>
                            );
                        })}
                    </tbody>
                </table>
            </div>
            
            <div className="divider-2 mb-30"></div>
            
            <div className="cart-action d-flex justify-content-between">
                <Link className="btn" href="/shop"><IoArrowBackOutline className="mr-10"/> Continuer vos achats</Link>
                <button className="btn mr-10 mb-sm-15" onClick={refreshBasket}>
                    <IoRefreshOutline className="mr-10"/> Actualiser le panier
                </button>
            </div>
        </>
    );
}