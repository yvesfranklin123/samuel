'use client';

import Link from "next/link";
import { MdEdit, MdDeleteForever } from "react-icons/md";
import { Product } from "./ProductListView"; // On réutilise l'interface Product

export default function ProductGridOne({ data }: { data: Product[] }) {
    return (
        <>
            <header className="card card-body mb-4">
                <div className="row gx-3">
                    <div className="col-lg-4 col-md-6 me-auto">
                        <input type="text" placeholder="Search..." className="form-control" />
                    </div>
                    <div className="col-lg-2 col-6 col-md-3">
                        <select className="form-select">
                            <option>All category</option>
                            <option>Electronics</option>
                            <option>Clothings</option>
                            <option>Something else</option>
                        </select>
                    </div>
                    <div className="col-lg-2 col-6 col-md-3">
                        <select className="form-select">
                            <option>Latest added</option>
                            <option>Cheap first</option>
                            <option>Most viewed</option>
                        </select>
                    </div>
                </div>
            </header>

            <div className="row">
                {data.map((item) => (
                    <div className="col-xl-3 col-lg-4 col-md-6" key={item.id}>
                        <div className="card card-product-grid">
                            <Link href="#" className="img-wrap"> 
                                <img src={`/admin-assets/imgs/items/${item.img}`} alt="Product" /> 
                            </Link>
                            <div className="info-wrap">
                                <div className="dropdown float-end">
                                    <Link href="#" className="btn btn-sm btn-brand rounded"> 
                                        <MdEdit style={{marginRight: '5px'}}/> Edit 
                                    </Link>
                                    {/* Dropdown HTML original simplifié pour React */}
                                </div>
                                <Link href="#" className="title">{item.name}</Link>
                                <div className="price mt-1">{item.price}</div>
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </>
    );
}