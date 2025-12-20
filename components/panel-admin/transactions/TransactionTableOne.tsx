'use client';

import Link from "next/link";

export interface Transaction {
    id: string;
    paid: string;
    method: string;
    date: string;
    cardImg?: string; // optionnel car paypal n'a pas forcément le même format
}

export default function TransactionTableOne({ data }: { data: Transaction[] }) {
    
    return (
        <div className="card">
            <div className="card-body">
                <div className="row">
                    <div className="col-lg-9">
                        <header className="border-bottom mb-4 pb-4">
                            <div className="row">
                                <div className="col-lg-5 col-6 me-auto">
                                    <input type="text" placeholder="Search..." className="form-control" />
                                </div>
                                <div className="col-lg-2 col-6">
                                    <select className="form-select">
                                        <option>Method</option>
                                        <option>Master card</option>
                                        <option>Visa card</option>
                                        <option>Paypal</option>
                                    </select>
                                </div>
                            </div>
                        </header>
                        
                        <div className="table-responsive">
                            <table className="table table-hover">
                                <thead>
                                    <tr>
                                        <th>Transaction ID</th>
                                        <th>Paid</th>
                                        <th>Method</th>
                                        <th>Date</th>
                                        <th className="text-end">Action</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {data.map((item, i) => (
                                        <tr key={i}>
                                            <td><b>{item.id}</b></td>
                                            <td>{item.paid}</td>
                                            <td>
                                                <div className="icontext">
                                                    {item.cardImg && (
                                                        <img 
                                                            className="icon border" 
                                                            src={`/admin-assets/imgs/card-brands/${item.cardImg}`} 
                                                            alt="Payment" 
                                                        />
                                                    )}
                                                    <span className="text text-muted">{item.method}</span>
                                                </div>
                                            </td>
                                            <td>{item.date}</td>
                                            <td className="text-end">
                                                <Link href="#" className="btn btn-sm btn-light font-sm rounded">Details</Link>
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    </div>
                    
                    {/* Sidebar Détails (Statique pour l'instant) */}
                    <aside className="col-lg-3">
                        <div className="box bg-light" style={{ minHeight: "80%" }}>
                            <p className="text-center text-muted my-5">
                                Please select transaction <br />
                                to see details
                            </p>
                        </div>
                    </aside>
                </div>
            </div>
        </div>
    );
}