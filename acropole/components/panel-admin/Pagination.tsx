'use client';
import Link from "next/link";
import { MdChevronRight } from "react-icons/md";

export default function Pagination() {
    return (
        <div className="pagination-area mt-15 mb-50">
            <nav aria-label="Page navigation example">
                <ul className="pagination justify-content-start">
                    <li className="page-item active"><Link className="page-link" href="#">01</Link></li>
                    <li className="page-item"><Link className="page-link" href="#">02</Link></li>
                    <li className="page-item"><Link className="page-link" href="#">03</Link></li>
                    <li className="page-item"><Link className="page-link dot" href="#">...</Link></li>
                    <li className="page-item"><Link className="page-link" href="#">16</Link></li>
                    <li className="page-item">
                        <Link className="page-link" href="#"><MdChevronRight /></Link>
                    </li>
                </ul>
            </nav>
        </div>
    );
}