'use client';

import Link from "next/link";
import { MdMoreHoriz } from "react-icons/md";

export interface OrderTwo {
    id: string;
    customerName: string;
    price: string;
    status: 'Received' | 'Cancelled' | 'Pending';
    date: string;
}

interface OrderTableTwoProps {
    data: OrderTwo[];
}

export default function OrderTableTwo({ data }: OrderTableTwoProps) {
    
    const getStatusColor = (status: string) => {
        switch(status) {
            case 'Pending': return 'alert-warning';
            case 'Received': return 'alert-success';
            case 'Cancelled': return 'alert-danger';
            default: return 'alert-secondary';
        }
    };

    return (
        <div className="row">
            {/* Colonne Gauche : Tableau */}
            <div className="col-md-9">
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
                                        <th>ID</th>
                                        <th>Customer name</th>
                                        <th>Price</th>
                                        <th>Status</th>
                                        <th>Date</th>
                                        <th className="text-end">Action</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {data.map((order) => (
                                        <tr key={order.id}>
                                            <td>{order.id}</td>
                                            <td><b>{order.customerName}</b></td>
                                            <td>{order.price}</td>
                                            <td><span className={`badge rounded-pill ${getStatusColor(order.status)}`}>{order.status}</span></td>
                                            <td>{order.date}</td>
                                            <td className="text-end d-flex justify-content-end gap-3">
                                                <Link href="/panel-admin/orders/detail" className="btn btn-md rounded font-sm">Detail</Link>
                                                <div className="dropdown">
                                                    <a href="#" data-bs-toggle="dropdown" className="btn btn-light rounded btn-sm font-sm"> <MdMoreHoriz /> </a>
                                                    <div className="dropdown-menu">
                                                        <a className="dropdown-item" href="#">View detail</a>
                                                        <a className="dropdown-item" href="#">Edit info</a>
                                                        <a className="dropdown-item text-danger" href="#">Delete</a>
                                                    </div>
                                                </div>
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    </div>
                </div>
            </div>

            {/* Colonne Droite : Filtres */}
            <div className="col-md-3">
                <div className="card mb-4">
                    <div className="card-body">
                        <h5 className="mb-3">Filter by</h5>
                        <form>
                            <div className="mb-4">
                                <label htmlFor="order_id" className="form-label">Order ID</label>
                                <input type="text" placeholder="Type here" className="form-control" id="order_id" />
                            </div>
                            <div className="mb-4">
                                <label htmlFor="order_customer" className="form-label">Customer</label>
                                <input type="text" placeholder="Type here" className="form-control" id="order_customer" />
                            </div>
                            <div className="mb-4">
                                <label className="form-label">Order Status</label>
                                <select className="form-select">
                                    <option>Published</option>
                                    <option>Draft</option>
                                </select>
                            </div>
                            <div className="mb-4">
                                <label htmlFor="order_total" className="form-label">Total</label>
                                <input type="text" placeholder="Type here" className="form-control" id="order_total" />
                            </div>
                            <div className="mb-4">
                                <label htmlFor="order_created_date" className="form-label">Date Added</label>
                                <input type="text" placeholder="Type here" className="form-control" id="order_created_date" />
                            </div>
                            <div className="mb-4">
                                <label htmlFor="order_modified_date" className="form-label">Date Modified</label>
                                <input type="text" placeholder="Type here" className="form-control" id="order_modified_date" />
                            </div>
                            <div className="mb-4">
                                <label htmlFor="order_customer_1" className="form-label">Customer</label>
                                <input type="text" placeholder="Type here" className="form-control" id="order_customer_1" />
                            </div>
                        </form>
                    </div>
                </div>
            </div>
        </div>
    );
}