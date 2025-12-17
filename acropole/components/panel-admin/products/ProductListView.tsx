'use client';

import Link from "next/link";
import { MdEdit, MdDeleteForever } from "react-icons/md";

// Interface des données
export interface Product {
    id: string;
    name: string;
    price: string;
    status: 'Active' | 'Disabled' | 'Archived';
    date: string;
    img: string;
}

export default function ProductListView({ data }: { data: Product[] }) {
    
    const getStatusColor = (status: string) => {
        switch(status) {
            case 'Active': return 'alert-success';
            case 'Disabled': return 'alert-danger';
            case 'Archived': return 'alert-warning';
            default: return 'alert-secondary';
        }
    };

    return (
        <div className="card mb-4">
            <header className="card-header">
                <div className="row align-items-center">
                    <div className="col col-check flex-grow-0">
                        <div className="form-check ms-2">
                            <input className="form-check-input" type="checkbox" />
                        </div>
                    </div>
                    <div className="col-md-3 col-12 me-auto mb-md-0 mb-3">
                        <select className="form-select">
                            <option>All category</option>
                            <option>Electronics</option>
                            <option>Clothes</option>
                            <option>Automobile</option>
                        </select>
                    </div>
                    <div className="col-md-2 col-6">
                        <input type="date" className="form-control" />
                    </div>
                    <div className="col-md-2 col-6">
                        <select className="form-select">
                            <option>Status</option>
                            <option>Active</option>
                            <option>Disabled</option>
                            <option>Show all</option>
                        </select>
                    </div>
                </div>
            </header>
            
            <div className="card-body">
                {data.map((item) => (
                    <article className="itemlist" key={item.id}>
                        <div className="row align-items-center">
                            <div className="col col-check flex-grow-0">
                                <div className="form-check">
                                    <input className="form-check-input" type="checkbox" />
                                </div>
                            </div>
                            <div className="col-lg-4 col-sm-4 col-8 flex-grow-1 col-name">
                                <Link className="itemside" href="#">
                                    <div className="left">
                                        <img 
                                            src={`/admin-assets/imgs/items/${item.img}`} 
                                            className="img-sm img-thumbnail" 
                                            alt="Item" 
                                        />
                                    </div>
                                    <div className="info">
                                        <h6 className="mb-0">{item.name}</h6>
                                    </div>
                                </Link>
                            </div>
                            <div className="col-lg-2 col-sm-2 col-4 col-price">
                                <span>{item.price}</span>
                            </div>
                            <div className="col-lg-2 col-sm-2 col-4 col-status">
                                <span className={`badge rounded-pill ${getStatusColor(item.status)}`}>
                                    {item.status}
                                </span>
                            </div>
                            <div className="col-lg-1 col-sm-2 col-4 col-date">
                                <span>{item.date}</span>
                            </div>
                            <div className="col-lg-2 col-sm-2 col-4 col-action text-end">
                                <a href="#" className="btn btn-sm font-sm rounded btn-brand" style={{marginRight: '5px'}}> 
                                    <MdEdit /> Edit 
                                </a>
                                <a href="#" className="btn btn-sm font-sm btn-light rounded"> 
                                    <MdDeleteForever /> Delete 
                                </a>
                            </div>
                        </div>
                    </article>
                ))}
            </div>
        </div>
    );
}