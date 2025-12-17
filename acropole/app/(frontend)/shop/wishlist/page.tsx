'use client';
import { useState } from 'react';
import Link from "next/link";
import { IoTrashOutline } from "react-icons/io5";
import Breadcrumb from "@/components/elements/Breadcrumb";
import Newsletter from "@/components/home/Newsletter";
import FeatureIcons from '@/components/home/FeatureIcons';

export default function ShopWishlist() {
    // Données fictives
    const [wishlistItems, setWishlistItems] = useState([
        { id: 1, name: "Field Roast Chao Cheese Creamy Original", img: "product-1-1.jpg", price: 2.51, stock: "In Stock", stockClass: "in-stock" },
        { id: 2, name: "Blue Diamond Almonds Lightly Salted", img: "product-2-1.jpg", price: 3.20, stock: "In Stock", stockClass: "in-stock" },
        { id: 3, name: "Fresh Organic Mustard Leaves Bell Pepper", img: "product-3-1.jpg", price: 2.43, stock: "In Stock", stockClass: "in-stock" },
        { id: 4, name: "Angie’s Boomchickapop Sweet & Salty ", img: "product-4-1.jpg", price: 3.21, stock: "Out Stock", stockClass: "out-stock" },
        { id: 5, name: "Foster Farms Takeout Crispy Classic", img: "product-5-1.jpg", price: 3.17, stock: "In Stock", stockClass: "in-stock" },
    ]);

    const removeItem = (id: number) => {
        setWishlistItems(wishlistItems.filter(item => item.id !== id));
    };

    return (
        <main className="main">
            <Breadcrumb parent="Shop" sub="Wishlist" />

            <div className="container mb-30 mt-50">
                <div className="row">
                    <div className="col-xl-10 col-lg-12 m-auto">
                        <div className="mb-50">
                            <h1 className="heading-2 mb-10">Your Wishlist</h1>
                            <h6 className="text-body">There are <span className="text-brand">{wishlistItems.length}</span> products in this list</h6>
                        </div>
                        <div className="table-responsive shopping-summery">
                            <table className="table table-wishlist">
                                <thead>
                                    <tr className="main-heading">
                                        <th className="custome-checkbox start pl-30">
                                            <input className="form-check-input" type="checkbox" name="checkbox" id="exampleCheckbox11" value="" />
                                            <label className="form-check-label" htmlFor="exampleCheckbox11"></label>
                                        </th>
                                        <th scope="col" colSpan={2}>Product</th>
                                        <th scope="col">Price</th>
                                        <th scope="col">Stock Status</th>
                                        <th scope="col">Action</th>
                                        <th scope="col" className="end">Remove</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {wishlistItems.map(item => (
                                        <tr className="pt-30" key={item.id}>
                                            <td className="custome-checkbox pl-30">
                                                <input className="form-check-input" type="checkbox" name="checkbox" id={`exampleCheckbox${item.id}`} value="" />
                                                <label className="form-check-label" htmlFor={`exampleCheckbox${item.id}`}></label>
                                            </td>
                                            <td className="image product-thumbnail pt-40"><img src={`/assets/imgs/shop/${item.img}`} alt="#" /></td>
                                            <td className="product-des product-name">
                                                <h6><Link className="product-name mb-10" href={`/shop/product/${item.id}`}>{item.name}</Link></h6>
                                                <div className="product-rate-cover">
                                                    <div className="product-rate d-inline-block">
                                                        <div className="product-rating" style={{width: '90%'}}></div>
                                                    </div>
                                                    <span className="font-small ml-5 text-muted"> (4.0)</span>
                                                </div>
                                            </td>
                                            <td className="price" data-title="Price">
                                                <h3 className="text-brand">${item.price}</h3>
                                            </td>
                                            <td className="text-center detail-info" data-title="Stock">
                                                <span className={`stock-status ${item.stockClass} mb-0`}> {item.stock} </span>
                                            </td>
                                            <td className="text-right" data-title="Cart">
                                                {item.stockClass === 'in-stock' ? (
                                                    <button className="btn btn-sm">Add to cart</button>
                                                ) : (
                                                    <button className="btn btn-sm btn-secondary">Contact Us</button>
                                                )}
                                            </td>
                                            <td className="action text-center" data-title="Remove">
                                                <button onClick={() => removeItem(item.id)} className="text-body"><IoTrashOutline /></button>
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    </div>
                </div>
            </div>

            <Newsletter />
            <FeatureIcons />

        </main>
    );
}