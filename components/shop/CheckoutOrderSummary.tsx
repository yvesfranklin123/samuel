'use client';

import Link from 'next/link';
import { IoLogOutOutline } from "react-icons/io5";
import { useBasket } from '@/contexts/BasketContext';

// URL API
const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000';

export default function CheckoutOrderSummary() {
    const { basketItems, cartTotal } = useBasket();

    // Helper Image
    const getImgUrl = (url: string) => {
        if (!url) return "/assets/imgs/shop/product-1-1.jpg";
        if (url.startsWith('http')) return url;
        return `${API_BASE_URL}/${url.replace(/\\/g, '/').replace('~', '').replace(/^\//, '')}`;
    };

    // Sécurité Total
    const finalTotal = Number(cartTotal) || 0;

    return (
        <div className="border p-40 cart-totals ml-30 mb-50">
            <div className="d-flex align-items-end justify-content-between mb-30">
                <h4>Votre Commande</h4>
                <h6 className="text-muted">Sous-total</h6>
            </div>
            <div className="divider-2 mb-30"></div>
            
            <div className="table-responsive order_table checkout">
                <table className="table no-border">
                    <tbody>
                        {basketItems.map((item) => {
                            const subTotal = (item.price * item.quantity).toLocaleString();
                            
                            return (
                                <tr key={item.id}>
                                    <td className="image product-thumbnail">
                                        <img 
                                            src={getImgUrl(item.image)} 
                                            alt={item.name} 
                                            style={{maxWidth:'80px', maxHeight:'80px', objectFit:'cover'}}
                                        />
                                    </td>
                                    <td>
                                        <h6 className="w-160 mb-5">
                                            <Link href={`/product-right/${item.productId}`} className="text-heading">
                                                {item.name}
                                            </Link>
                                        </h6>
                                        <div className="product-rate-cover">
                                            <div className="product-rate d-inline-block">
                                                <div className="product-rating" style={{width: "90%"}}></div>
                                            </div>
                                            <span className="font-small ml-5 text-muted"> (4.0)</span>
                                        </div>
                                    </td>
                                    <td>
                                        <h6 className="text-muted pl-20 pr-20">x {item.quantity}</h6>
                                    </td>
                                    <td>
                                        <h4 className="text-brand">{subTotal} FCFA</h4>
                                    </td>
                                </tr>
                            );
                        })}
                        
                        {/* Résumé Financier */}
                        <tr>
                            <td colSpan={4}><div className="divider-2 mt-10 mb-10"></div></td>
                        </tr>
                        <tr>
                            <td colSpan={3} className="text-end"><h6 className="text-muted">Sous-total</h6></td>
                            <td className="text-end"><h4 className="text-brand">{finalTotal.toLocaleString()} FCFA</h4></td>
                        </tr>
                        <tr>
                            <td colSpan={3} className="text-end"><h6 className="text-muted">Livraison</h6></td>
                            <td className="text-end"><h5 className="text-heading">Gratuite</h5></td>
                        </tr>
                        <tr>
                            <td colSpan={3} className="text-end"><h6 className="text-muted">Total</h6></td>
                            <td className="text-end"><h4 className="text-brand">{finalTotal.toLocaleString()} FCFA</h4></td>
                        </tr>
                    </tbody>
                </table>
            </div>

            <div className="payment ml-30">
                <h4 className="mb-30">Paiement</h4>
                <div className="payment_option">
                    <div className="custome-radio">
                        <input className="form-check-input" required type="radio" name="payment_option" id="exampleRadios3" defaultChecked />
                        <label className="form-check-label" htmlFor="exampleRadios3">Virement Bancaire</label>
                    </div>
                    <div className="custome-radio">
                        <input className="form-check-input" required type="radio" name="payment_option" id="exampleRadios4" />
                        <label className="form-check-label" htmlFor="exampleRadios4">Paiement à la livraison</label>
                    </div>
                    <div className="custome-radio">
                        <input className="form-check-input" required type="radio" name="payment_option" id="exampleRadios5" />
                        <label className="form-check-label" htmlFor="exampleRadios5">Paiement Mobile (OM/Momo)</label>
                    </div>
                </div>
                
                <div className="payment-logo d-flex">
                    <img className="mr-15" src="/assets/imgs/theme/icons/payment-paypal.svg" alt="" />
                    <img className="mr-15" src="/assets/imgs/theme/icons/payment-visa.svg" alt="" />
                    <img className="mr-15" src="/assets/imgs/theme/icons/payment-master.svg" alt="" />
                </div>
                
                <button type="button" className="btn btn-fill-out btn-block mt-30">
                    Confirmer la Commande <IoLogOutOutline className="ml-15"/>
                </button>
            </div>
        </div>
    );
}