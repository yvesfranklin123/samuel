import Link from "next/link";
import { MdAdd } from "react-icons/md";
import SellerTable from "@/components/panel-admin/sellers/SellerTable";
import Pagination from "@/components/panel-admin/Pagination";

async function getSellersList() {
    return [
        { id: "439", name: "Eleanor Pena", email: "eleanor2020@example.com", status: "Active", date: "08.07.2020", img: "avatar-1.png" },
        { id: "129", name: "Mary Monasa", email: "monalisa@example.com", status: "Active", date: "11.07.2020", img: "avatar-2.png" },
        { id: "400", name: "Jonatan Ive", email: "mrjohn@example.com", status: "Active", date: "08.07.2020", img: "avatar-3.png" },
        { id: "439", name: "Eleanor Pena", email: "eleanor2020@example.com", status: "Inactive", date: "08.07.2020", img: "avatar-4.png" },
        { id: "439", name: "Albert Pushkin", email: "someone@mymail.com", status: "Active", date: "20.11.2019", img: "avatar-1.png" },
    ];
}

export default async function SellersListPage() {
    const data = await getSellersList();

    return (
        <section className="content-main">
            <div className="content-header">
                <h2 className="content-title">Sellers list</h2>
                <div>
                    <Link href="#" className="btn btn-primary">
                        <MdAdd style={{verticalAlign: 'middle'}}/> Create new
                    </Link>
                </div>
            </div>

            <SellerTable data={data} />
            
            <Pagination />
        </section>
    );
}