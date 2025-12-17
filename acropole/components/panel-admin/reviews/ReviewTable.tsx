'use client';

import Link from "next/link";
import { MdMoreHoriz } from "react-icons/md";

export interface Review {
    id: string;
    product: string;
    userName: string;
    ratingPercentage: string; // ex: "60%", "100%"
    date: string;
}

export default function ReviewTable({ data }: { data: Review[] }) {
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
                                <th>
                                    <div className="form-check">
                                        <input className="form-check-input" type="checkbox" />
                                    </div>
                                </th>
                                <th>#ID</th>
                                <th>Product</th>
                                <th>Name</th>
                                <th>Rating</th>
                                <th>Date</th>
                                <th className="text-end">Action</th>
                            </tr>
                        </thead>
                        <tbody>
                            {data.map((review) => (
                                <tr key={review.id}>
                                    <td>
                                        <div className="form-check">
                                            <input className="form-check-input" type="checkbox" />
                                        </div>
                                    </td>
                                    <td>{review.id}</td>
                                    <td><b>{review.product}</b></td>
                                    <td>{review.userName}</td>
                                    <td>
                                        <ul className="rating-stars">
                                            {/* Style dynamique pour la largeur des étoiles */}
                                            <li style={{ width: review.ratingPercentage }} className="stars-active">
                                                <img src="/admin-assets/imgs/icons/stars-active.svg" alt="stars" />
                                            </li>
                                            <li>
                                                <img src="/admin-assets/imgs/icons/starts-disable.svg" alt="stars" />
                                            </li>
                                        </ul>
                                    </td>
                                    <td>{review.date}</td>
                                    <td className="text-end d-flex justify-content-end gap-3">
                                        <a href="#" className="btn btn-md rounded font-sm">Detail</a>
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