'use client';

import Link from "next/link";

interface SellerTableProps {
    data: any[]; // On pourrait réutiliser l'interface Seller plus haut
}

export default function SellerTable({ data }: SellerTableProps) {
    
    const getStatusBadge = (status: string) => {
        return status === 'Active' 
            ? <span className="badge rounded-pill alert-success">Active</span>
            : <span className="badge rounded-pill alert-danger">Inactive</span>;
    };

    return (
        <div className="card mb-4">
            <header className="card-header">
                <div className="row gx-3">
                    <div className="col-lg-4 col-md-6 me-auto">
                        <input type="text" placeholder="Search..." className="form-control" />
                    </div>
                    <div className="col-lg-2 col-md-3 col-6">
                        <select className="form-select">
                            <option>Status</option>
                            <option>Active</option>
                            <option>Disabled</option>
                            <option>Show all</option>
                        </select>
                    </div>
                    <div className="col-lg-2 col-md-3 col-6">
                        <select className="form-select">
                            <option>Show 20</option>
                            <option>Show 30</option>
                            <option>Show 40</option>
                        </select>
                    </div>
                </div>
            </header>
            
            <div className="card-body">
                <div className="table-responsive">
                    <table className="table table-hover">
                        <thead>
                            <tr>
                                <th>Seller</th>
                                <th>Email</th>
                                <th>Status</th>
                                <th>Registered</th>
                                <th className="text-end">Action</th>
                            </tr>
                        </thead>
                        <tbody>
                            {data.map((seller, i) => (
                                <tr key={i}>
                                    <td width="40%">
                                        <Link href="/panel-admin/sellers/profile" className="itemside">
                                            <div className="left">
                                                <img src={`/admin-assets/imgs/people/${seller.img}`} className="img-sm img-avatar" alt="Userpic" />
                                            </div>
                                            <div className="info pl-3">
                                                <h6 className="mb-0 title">{seller.name}</h6>
                                                <small className="text-muted">Seller ID: #{seller.id}</small>
                                            </div>
                                        </Link>
                                    </td>
                                    <td>{seller.email}</td>
                                    <td>{getStatusBadge(seller.status)}</td>
                                    <td>{seller.date}</td>
                                    <td className="text-end">
                                        <Link href="/panel-admin/sellers/profile" className="btn btn-sm btn-brand rounded font-sm mt-15">
                                            View details
                                        </Link>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
}