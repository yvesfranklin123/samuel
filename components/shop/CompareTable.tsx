'use client';
import Link from 'next/link';
import { IoTrashOutline, IoCartOutline, IoHeadsetOutline } from "react-icons/io5";

export default function CompareTable() {
    // Données des produits (pour l'exemple)
    const products = [
        {
            id: 1,
            name: "J.Crew Mercantile Women's Short",
            image: "product-2-1.jpg",
            price: 12.00,
            rating: 121,
            weight: "320 gram",
            stock: "In Stock",
            stockClass: "in-stock"
        },
        {
            id: 2,
            name: "Amazon Essentials Women's Tanks",
            image: "product-1-1.jpg",
            price: 14.00,
            rating: 35,
            weight: "370 gram",
            stock: "Out of stock",
            stockClass: "out-stock"
        },
        {
            id: 3,
            name: "Amazon Brand - Daily Ritual Wom",
            image: "product-3-1.jpg",
            price: 15.00,
            rating: 125,
            weight: "380 gram",
            stock: "In Stock",
            stockClass: "in-stock"
        }
    ];

    return (
        <div className="table-responsive">
            <table className="table text-center table-compare">
                <tbody>
                    
                    {/* Ligne Images (Preview) */}
                    <tr className="pr_image">
                        <td className="text-muted font-sm fw-600 font-heading mw-200">Preview</td>
                        {products.map(p => (
                            <td className="row_img" key={p.id}>
                                <img src={`/assets/imgs/shop/${p.image}`} alt="compare-img" />
                            </td>
                        ))}
                    </tr>
                    
                    {/* Ligne Noms */}
                    <tr className="pr_title">
                        <td className="text-muted font-sm fw-600 font-heading">Name</td>
                        {products.map(p => (
                            <td className="product_name" key={p.id}>
                                <h6><Link href={`/shop/product/${p.id}`} className="text-heading">{p.name}</Link></h6>
                            </td>
                        ))}
                    </tr>

                    {/* Ligne Prix */}
                    <tr className="pr_price">
                        <td className="text-muted font-sm fw-600 font-heading">Price</td>
                        {products.map(p => (
                            <td className="product_price" key={p.id}>
                                <h4 className="price text-brand">${p.price.toFixed(2)}</h4>
                            </td>
                        ))}
                    </tr>

                    {/* Ligne Note (Rating) */}
                    <tr className="pr_rating">
                        <td className="text-muted font-sm fw-600 font-heading">Rating</td>
                        {products.map(p => (
                            <td key={p.id}>
                                <div className="rating_wrap">
                                    <div className="product-rate d-inline-block">
                                        <div className="product-rating" style={{width: "90%"}}></div>
                                    </div>
                                    <span className="rating_num">({p.rating})</span>
                                </div>
                            </td>
                        ))}
                    </tr>

                    {/* Ligne Description */}
                    <tr className="description">
                        <td className="text-muted font-sm fw-600 font-heading">Description</td>
                        {products.map(p => (
                            <td className="row_text font-xs" key={p.id}>
                                <p className="font-sm text-muted">Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s.</p>
                            </td>
                        ))}
                    </tr>

                    {/* Ligne Stock */}
                    <tr className="pr_stock">
                        <td className="text-muted font-sm fw-600 font-heading">Stock status</td>
                        {products.map(p => (
                            <td className="row_stock" key={p.id}>
                                <span className={`stock-status ${p.stockClass} mb-0`}>{p.stock}</span>
                            </td>
                        ))}
                    </tr>

                    {/* Ligne Poids */}
                    <tr className="pr_weight">
                        <td className="text-muted font-sm fw-600 font-heading">Weight</td>
                        {products.map(p => (
                            <td className="row_weight" key={p.id}>{p.weight}</td>
                        ))}
                    </tr>

                    {/* Ligne Dimensions */}
                    <tr className="pr_dimensions">
                        <td className="text-muted font-sm fw-600 font-heading">Dimensions</td>
                        {products.map(p => (
                            <td className="row_dimensions" key={p.id}>N/A</td>
                        ))}
                    </tr>

                    {/* Ligne Boutons (Buy Now) */}
                    <tr className="pr_add_to_cart">
                        <td className="text-muted font-sm fw-600 font-heading">Buy now</td>
                        {products.map((p, index) => (
                            <td className="row_btn" key={p.id}>
                                {index === 1 ? (
                                    <button className="btn btn-sm btn-secondary"><IoHeadsetOutline className="mr-5"/>Contact Us</button>
                                ) : (
                                    <button className="btn btn-sm"><IoCartOutline className="mr-5"/>Add to cart</button>
                                )}
                            </td>
                        ))}
                    </tr>

                    {/* Ligne Suppression */}
                    <tr className="pr_remove text-muted">
                        <td className="text-muted font-md fw-600"></td>
                        {products.map(p => (
                            <td className="row_remove" key={p.id}>
                                <a href="#" className="text-muted"><IoTrashOutline className="mr-5"/><span>Remove</span></a>
                            </td>
                        ))}
                    </tr>

                </tbody>
            </table>
        </div>
    );
}