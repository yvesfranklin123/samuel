'use client';

import Link from 'next/link';
import { IoExitOutline } from "react-icons/io5";
import { useBasket } from '@/contexts/BasketContext';

export default function CartTotals() {
    const { cartTotal } = useBasket();

    // Sécurité supplémentaire : si cartTotal est NaN ou null, on affiche 0
    const finalTotal = Number(cartTotal) || 0;

    return (
        <div className="border p-md-4 cart-totals ml-30">
            <div className="table-responsive">
                <table className="table no-border">
                    <tbody>
                        <tr>
                            <td className="cart_total_label">
                                <h6 className="text-muted">Sous-total</h6>
                            </td>
                            <td className="cart_total_amount">
                                <h4 className="text-brand text-end">{finalTotal.toLocaleString()} FCFA</h4>
                            </td>
                        </tr>
                        <tr>
                            <td scope="col" colSpan={2}>
                                <div className="divider-2 mt-10 mb-10"></div>
                            </td>
                        </tr>
                        <tr>
                            <td className="cart_total_label">
                                <h6 className="text-muted">Livraison</h6>
                            </td>
                            <td className="cart_total_amount">
                                <h5 className="text-heading text-end">Gratuite</h5>
                            </td>
                        </tr>
                        <tr>
                            <td className="cart_total_label">
                                <h6 className="text-muted">Estimation pour</h6>
                            </td>
                            <td className="cart_total_amount">
                                <h5 className="text-heading text-end">Cameroun</h5>
                            </td>
                        </tr>
                        <tr>
                            <td scope="col" colSpan={2}>
                                <div className="divider-2 mt-10 mb-10"></div>
                            </td>
                        </tr>
                        <tr>
                            <td className="cart_total_label">
                                <h6 className="text-muted">Total</h6>
                            </td>
                            <td className="cart_total_amount">
                                <h4 className="text-brand text-end">{finalTotal.toLocaleString()} FCFA</h4>
                            </td>
                        </tr>
                    </tbody>
                </table>
            </div>
            <Link href="/shop/checkout" className="btn mb-20 w-100">
                Procéder au paiement <IoExitOutline className="ml-15"/>
            </Link>
        </div>
    );
}