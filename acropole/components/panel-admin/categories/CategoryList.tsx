'use client';

import Link from "next/link";
import { MdMoreHoriz, MdSubdirectoryArrowRight } from "react-icons/md";

// Définition du type de données pour TypeScript
export interface Category {
    id: number;
    name: string;
    desc: string;
    slug: string;
    order: number;
    isSub: boolean;
}

interface CategoryListProps {
    data: Category[];
}

export default function CategoryList({ data }: CategoryListProps) {
    return (
        <div className="col-md-9">
            <div className="table-responsive">
                <table className="table table-hover">
                    <thead>
                        <tr>
                            <th className="text-center">
                                <div className="form-check">
                                    <input className="form-check-input" type="checkbox" />
                                </div>
                            </th>
                            <th>ID</th>
                            <th>Name</th>
                            <th>Description</th>
                            <th>Slug</th>
                            <th>Order</th>
                            <th className="text-end">Action</th>
                        </tr>
                    </thead>
                    <tbody>
                        {data.map((cat) => (
                            <tr key={cat.id}>
                                <td className="text-center">
                                    {/* Si c'est une sous-catégorie, on met une flèche, sinon une checkbox */}
                                    {cat.isSub ? (
                                        <MdSubdirectoryArrowRight className="text-muted" style={{ fontSize: '20px' }} />
                                    ) : (
                                        <div className="form-check">
                                            <input className="form-check-input" type="checkbox" />
                                        </div>
                                    )}
                                </td>
                                <td>{cat.id}</td>
                                <td><b>{cat.name}</b></td>
                                <td>{cat.desc}</td>
                                <td>{cat.slug}</td>
                                <td>{cat.order}</td>
                                <td className="text-end">
                                    <div className="dropdown">
                                        <a href="#" data-bs-toggle="dropdown" className="btn btn-light rounded btn-sm font-sm"> 
                                            <MdMoreHoriz /> 
                                        </a>
                                        <div className="dropdown-menu">
                                            <Link className="dropdown-item" href="#">View detail</Link>
                                            <Link className="dropdown-item" href="#">Edit info</Link>
                                            <Link className="dropdown-item text-danger" href="#">Delete</Link>
                                        </div>
                                    </div>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
}