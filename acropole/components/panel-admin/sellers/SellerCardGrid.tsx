'use client';

import Link from "next/link";

export interface Seller {
    id: string;
    name: string;
    email: string;
    img: string;
    status?: 'Active' | 'Inactive';
    date?: string;
}

export default function SellerCardGrid({ data }: { data: Seller[] }) {
    return (
        <div className="card mb-4">
            <header className="card-header">
                <div className="row gx-3">
                    <div className="col-lg-4 col-md-6 me-auto">
                        <input type="text" placeholder="Search..." className="form-control" />
                    </div>
                    <div className="col-lg-2 col-6 col-md-3">
                        <select className="form-select">
                            <option>Show 20</option>
                            <option>Show 30</option>
                            <option>Show 40</option>
                            <option>Show all</option>
                        </select>
                    </div>
                    <div className="col-lg-2 col-6 col-md-3">
                        <select className="form-select">
                            <option>Status: all</option>
                            <option>Active only</option>
                            <option>Disabled</option>
                        </select>
                    </div>
                </div>
            </header>
            
            <div className="card-body">
                <div className="row row-cols-1 row-cols-sm-2 row-cols-lg-3 row-cols-xl-4">
                    {data.map((seller) => (
                        <div className="col" key={seller.id}>
                            <div className="card card-user">
                                <div className="card-header">
                                    <img 
                                        className="img-md img-avatar" 
                                        src={`/admin-assets/imgs/people/${seller.img}`} 
                                        alt="User pic" 
                                    />
                                </div>
                                <div className="card-body">
                                    <h5 className="card-title mt-50">{seller.name}</h5>
                                    <div className="card-text text-muted">
                                        <p className="m-0">Seller ID: #{seller.id}</p>
                                        <p>{seller.email}</p>
                                        <Link href="/panel-admin/sellers/profile" className="btn btn-sm btn-brand rounded font-sm mt-15">
                                            View details
                                        </Link>
                                    </div>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
}