'use client';
import Link from 'next/link';
import { useState } from 'react';
import { IoTrashOutline, IoRefreshOutline, IoArrowBackOutline } from "react-icons/io5";

export default function CartTable() {
    // Données fictives pour l'exemple
    const [cartItems, setCartItems] = useState([
        { id: 1, name: "Field Roast Chao Cheese Creamy Original", img: "product-1-1.jpg", price: 2.51, qty: 1, rating: 4.0 },
        { id: 2, name: "Blue Diamond Almonds Lightly Salted", img: "product-2-1.jpg", price: 3.20, qty: 1, rating: 4.0 },
        { id: 3, name: "Fresh Organic Mustard Leaves Bell Pepper", img: "product-3-1.jpg", price: 2.43, qty: 1, rating: 4.0 },
    ]);

    const removeItem = (id: number) => {
        setCartItems(cartItems.filter(item => item.id !== id));
    };

    return (
        <>
            <div className="table-responsive shopping-summery">
                <table className="table table-wishlist">
                    <thead>
                        <tr className="main-heading">
                            <th className="custome-checkbox start pl-30">
                                <input className="form-check-input" type="checkbox" name="checkbox" id="exampleCheckbox11" value="" />
                                <label className="form-check-label" htmlFor="exampleCheckbox11"></label>
                            </th>
                            <th scope="col" colSpan={2}>Product</th>
                            <th scope="col">Unit Price</th>
                            <th scope="col">Quantity</th>
                            <th scope="col">Subtotal</th>
                            <th scope="col" className="end">Remove</th>
                        </tr>
                    </thead>
                    <tbody>
                        {cartItems.map(item => (
                            <tr className="pt-30" key={item.id}>
                                <td className="custome-checkbox pl-30">
                                    <input className="form-check-input" type="checkbox" name="checkbox" id={`exampleCheckbox${item.id}`} value="" />
                                    <label className="form-check-label" htmlFor={`exampleCheckbox${item.id}`}></label>
                                </td>
                                <td className="image product-thumbnail pt-40">
                                    <img src={`/assets/imgs/shop/${item.img}`} alt="#" />
                                </td>
                                <td className="product-des product-name">
                                    <h6 className="mb-5"><Link className="product-name mb-10 text-heading" href={`/shop/product/${item.id}`}>{item.name}</Link></h6>
                                    <div className="product-rate-cover">
                                        <div className="product-rate d-inline-block">
                                            <div className="product-rating" style={{ width: "90%" }}></div>
                                        </div>
                                        <span className="font-small ml-5 text-muted"> ({item.rating})</span>
                                    </div>
                                </td>
                                <td className="price" data-title="Price">
                                    <h4 className="text-body">${item.price} </h4>
                                </td>
                                <td className="text-center detail-info" data-title="Stock">
                                    <div className="detail-extralink mr-15">
                                        <div className="detail-qty border radius">
                                            <Link href="#" className="qty-down"><i className="fi-rs-angle-small-down"></i></Link>
                                            <input type="text" name="quantity" className="qty-val" value={item.qty} min="1" readOnly />
                                            <Link href="#" className="qty-up"><i className="fi-rs-angle-small-up"></i></Link>
                                        </div>
                                    </div>
                                </td>
                                <td className="price" data-title="Price">
                                    <h4 className="text-brand">${(item.price * item.qty).toFixed(2)} </h4>
                                </td>
                                <td className="action text-center" data-title="Remove">
                                    <button onClick={() => removeItem(item.id)} className="text-body"><IoTrashOutline /></button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
            
            <div className="divider-2 mb-30"></div>
            
            <div className="cart-action d-flex justify-content-between">
                <Link className="btn" href="/shop"><IoArrowBackOutline className="mr-10"/> Continue Shopping</Link>
                <Link className="btn mr-10 mb-sm-15" href="#"><IoRefreshOutline className="mr-10"/> Update Cart</Link>
            </div>
        </>
    );
}