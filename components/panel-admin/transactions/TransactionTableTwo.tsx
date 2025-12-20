'use client';

import Link from "next/link";
import { MdLaunch } from "react-icons/md";
import { Transaction } from "./TransactionTableOne";

export default function TransactionTableTwo({ data }: { data: Transaction[] }) {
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
                    
                    {/* Sidebar Détails (Exemple rempli) */}
                    <aside className="col-lg-3">
                        <div className="box bg-light" style={{ minHeight: "80%" }}>
                            <h6 className="mt-15">Transaction Details</h6>
                            <hr />
                            <h6 className="mb-0">Supplier:</h6>
                            <p>TemplateMount</p>
                            <br />
                            <h6 className="mb-0">Date:</h6>
                            <p>December 19th, 2020</p>
                            <br />
                            <h6 className="mb-0">Billing address</h6>
                            <p>1901 Thornridge Cir. Shiloh, Hawaii 81063</p>
                            <br />
                            <h6 className="mb-0">VAT ID:</h6>
                            <p>54741654160</p>
                            <br />
                            <h6 className="mb-0">Email:</h6>
                            <p>support@example.com</p>
                            <br />
                            <h6 className="mb-0">Item purchased:</h6>
                            <br />
                            <p>
                                <Link href="#"> Adidas Air Jordan <MdLaunch style={{verticalAlign: 'middle'}}/> </Link>
                                <br />
                                <Link href="#"> Great product <MdLaunch style={{verticalAlign: 'middle'}}/> </Link>
                            </p>
                            <br />
                            <p>Payment: PayPal</p>
                            <p className="h4">$457.14</p>
                            <hr />
                            <Link className="btn btn-light" href="#"> Download receipt </Link>
                        </div>
                    </aside>
                </div>
            </div>
        </div>
    );
}