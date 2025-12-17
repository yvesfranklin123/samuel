import Link from "next/link";
import { MdAdd } from "react-icons/md";
import SellerCardGrid, { Seller } from "@/components/panel-admin/sellers/SellerCardGrid";
import Pagination from "@/components/panel-admin/Pagination";

async function getSellersCards() {
    const sellers: Seller[] = [
        { id: "409", name: "Mary Sandra", email: "mary90@example.com", img: "avatar-1.png" },
        { id: "478", name: "Leslie Alexander", email: "leslie@example.com", img: "avatar-2.png" },
        { id: "479", name: "Leslie Alexander", email: "leslie@example.com", img: "avatar-3.png" },
        { id: "171", name: "Floyd Miles", email: "fedor12@example.com", img: "avatar-4.png" },
        { id: "987", name: "John Alexander", email: "john@mymail.com", img: "avatar-1.png" },
        { id: "480", name: "Albert Flores", email: "leslie@example.com", img: "avatar-3.png" },
        { id: "481", name: "Leslie Alexander", email: "leslie@example.com", img: "avatar-4.png" },
        { id: "482", name: "Marx Alberto", email: "leslie@example.com", img: "avatar-1.png" },
    ];
    return sellers;
}

export default async function SellersCardsPage() {
    const data = await getSellersCards();

    return (
        <section className="content-main">
            <div className="content-header">
                <h2 className="content-title">Sellers cards</h2>
                <div>
                    <Link href="#" className="btn btn-primary">
                        <MdAdd style={{verticalAlign: 'middle'}}/> Create new
                    </Link>
                </div>
            </div>

            <SellerCardGrid data={data} />
            
            <Pagination />
        </section>
    );
}