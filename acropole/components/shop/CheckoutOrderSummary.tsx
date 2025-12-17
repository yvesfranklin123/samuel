'use client';
import Link from 'next/link';
import { IoLogOutOutline } from "react-icons/io5";

export default function CheckoutOrderSummary() {
    return (
        <div className="border p-40 cart-totals ml-30 mb-50">
            <div className="d-flex align-items-end justify-content-between mb-30">
                <h4>Your Order</h4>
                <h6 className="text-muted">Subtotal</h6>
            </div>
            <div className="divider-2 mb-30"></div>
            
            <div className="table-responsive order_table checkout">
                <table className="table no-border">
                    <tbody>
                        <tr>
                            <td className="image product-thumbnail"><img src="/assets/imgs/shop/product-1-1.jpg" alt="#" /></td>
                            <td>
                                <h6 className="w-160 mb-5"><Link href="/shop/product/1" className="text-heading">Yidarton Women Summer Blue</Link></h6>
                                <div className="product-rate-cover">
                                    <div className="product-rate d-inline-block">
                                        <div className="product-rating" style={{width: "90%"}}></div>
                                    </div>
                                    <span className="font-small ml-5 text-muted"> (4.0)</span>
                                </div>
                            </td>
                            <td><h6 className="text-muted pl-20 pr-20">x 1</h6></td>
                            <td><h4 className="text-brand">$13.3</h4></td>
                        </tr>
                        <tr>
                            <td className="image product-thumbnail"><img src="/assets/imgs/shop/product-2-1.jpg" alt="#" /></td>
                            <td>
                                <h6 className="w-160 mb-5"><Link href="/shop/product/2" className="text-heading">Seeds of Change Organic Quinoa</Link></h6>
                                <div className="product-rate-cover">
                                    <div className="product-rate d-inline-block">
                                        <div className="product-rating" style={{width: "90%"}}></div>
                                    </div>
                                    <span className="font-small ml-5 text-muted"> (4.0)</span>
                                </div>
                            </td>
                            <td><h6 className="text-muted pl-20 pr-20">x 1</h6></td>
                            <td><h4 className="text-brand">$15.0</h4></td>
                        </tr>
                    </tbody>
                </table>
            </div>

            <div className="payment ml-30">
                <h4 className="mb-30">Payment</h4>
                <div className="payment_option">
                    <div className="custome-radio">
                        <input className="form-check-input" required type="radio" name="payment_option" id="exampleRadios3" defaultChecked />
                        <label className="form-check-label" htmlFor="exampleRadios3">Direct Bank Transfer</label>
                    </div>
                    <div className="custome-radio">
                        <input className="form-check-input" required type="radio" name="payment_option" id="exampleRadios4" />
                        <label className="form-check-label" htmlFor="exampleRadios4">Cash on delivery</label>
                    </div>
                    <div className="custome-radio">
                        <input className="form-check-input" required type="radio" name="payment_option" id="exampleRadios5" />
                        <label className="form-check-label" htmlFor="exampleRadios5">Online Gateway</label>
                    </div>
                </div>
                <div className="payment-logo d-flex">
                    <img className="mr-15" src="/assets/imgs/theme/icons/payment-paypal.svg" alt="" />
                    <img className="mr-15" src="/assets/imgs/theme/icons/payment-visa.svg" alt="" />
                    <img className="mr-15" src="/assets/imgs/theme/icons/payment-master.svg" alt="" />
                    <img src="/assets/imgs/theme/icons/payment-zapper.svg" alt="" />
                </div>
                <Link href="#" className="btn btn-fill-out btn-block mt-30">Place an Order<IoLogOutOutline className="ml-15"/></Link>
            </div>
        </div>
    );
}