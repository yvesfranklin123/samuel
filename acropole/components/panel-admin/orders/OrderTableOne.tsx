'use client';

import Link from "next/link";
import { MdMoreHoriz } from "react-icons/md";

// Définition du type de commande
export interface OrderOne {
    id: string;
    name: string;
    email: string;
    total: string;
    status: 'Pending' | 'Received' | 'Canceled';
    date: string;
}

interface OrderTableOneProps {
    data: OrderOne[];
}

export default function OrderTableOne({ data }: OrderTableOneProps) {
    
    // Helper pour la couleur des badges
    const getStatusColor = (status: string) => {
        switch(status) {
            case 'Pending': return 'alert-warning';
            case 'Received': return 'alert-success';
            case 'Canceled': return 'alert-danger';
            default: return 'alert-secondary';
        }
    };

    return (
        <div className="card mb-4">
            <header className="card-header">
                <div className="row gx-3">
                    <div className="col-lg-4 col-md-6 me-auto">
                        <input type="text" placeholder="Search..." className="form-control" />
                    </div>
                    <div className="col-lg-2 col-6 col-md-3">
                        <select className="form-select">
                            <option>Status</option>
                            <option>Active</option>
                            <option>Disabled</option>
                            <option>Show all</option>
                        </select>
                    </div>
                    <div className="col-lg-2 col-6 col-md-3">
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
                                <th>#ID</th>
                                <th scope="col">Name</th>
                                <th scope="col">Email</th>
                                <th scope="col">Total</th>
                                <th scope="col">Status</th>
                                <th scope="col">Date</th>
                                <th scope="col" className="text-end">Action</th>
                            </tr>
                        </thead>
                        <tbody>
                            {data.map((order) => (
                                <tr key={order.id}>
                                    <td>{order.id}</td>
                                    <td><b>{order.name}</b></td>
                                    <td>{order.email}</td>
                                    <td>{order.total}</td>
                                    <td>
                                        <span className={`badge rounded-pill ${getStatusColor(order.status)}`}>
                                            {order.status}
                                        </span>
                                    </td>
                                    <td>{order.date}</td>
                                    <td className="text-end d-flex justify-content-end gap-3">
                                        <Link href={`/panel-admin/orders/detail`} className="btn btn-md rounded font-sm">Detail</Link>
                                        <div className="dropdown">
                                            <a href="#" data-bs-toggle="dropdown" className="btn btn-light rounded btn-sm font-sm"> 
                                                <MdMoreHoriz /> 
                                            </a>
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
    );
}