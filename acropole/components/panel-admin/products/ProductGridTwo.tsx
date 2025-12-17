'use client';

import Link from "next/link";
import { MdEdit, MdDeleteForever } from "react-icons/md";
import { Product } from "./ProductListView";

export default function ProductGridTwo({ data }: { data: Product[] }) {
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

            {/* Notez les classes CSS différentes ici : row-cols-xxl-5 */}
            <div className="row gx-3 row-cols-1 row-cols-sm-2 row-cols-md-3 row-cols-xl-4 row-cols-xxl-5">
                {data.map((item) => (
                    <div className="col" key={item.id}>
                        <div className="card card-product-grid">
                            <Link href="#" className="img-wrap"> 
                                <img src={`/admin-assets/imgs/items/${item.img}`} alt="Product" /> 
                            </Link>
                            <div className="info-wrap">
                                <Link href="#" className="title text-truncate">{item.name}</Link>
                                <div className="price mb-2">{item.price}</div>
                                
                                <Link href="#" className="btn btn-sm font-sm rounded btn-brand me-1"> 
                                    <MdEdit /> Edit 
                                </Link>
                                <Link href="#" className="btn btn-sm font-sm btn-light rounded"> 
                                    <MdDeleteForever /> Delete 
                                </Link>
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </>
    );
}