import Link from "next/link";
import ProductGridOne from "@/components/panel-admin/products/ProductGridOne";
import Pagination from "@/components/panel-admin/Pagination";
import { Product } from "@/components/panel-admin/products/ProductListView";

async function getProductsGrid() {
    const products: Product[] = [
        { id: "1", name: "Haagen-Dazs Caramel Cone Ice", price: "$179.00", status: "Active", date: "", img: "1.jpg" },
        { id: "2", name: "Seeds of Change Organic Quinoa", price: "$179.00", status: "Active", date: "", img: "2.jpg" },
        { id: "3", name: "All Natural Italian-Style", price: "$179.00", status: "Active", date: "", img: "3.jpg" },
        { id: "4", name: "Boomchick apop Sweet & Salty", price: "$179.00", status: "Active", date: "", img: "4.jpg" },
        { id: "5", name: "Haagen-Dazs Caramel Cone Ice", price: "$179.00", status: "Active", date: "", img: "5.jpg" },
        { id: "6", name: "Haagen-Dazs Caramel Cone Ice", price: "$179.00", status: "Active", date: "", img: "6.jpg" },
        { id: "7", name: "Haagen-Dazs Caramel Cone Ice", price: "$179.00", status: "Active", date: "", img: "7.jpg" },
        { id: "8", name: "Apple Airpods CB-133", price: "$179.00", status: "Active", date: "", img: "8.jpg" },
    ];
    return products;
}

export default async function ProductGridPage() {
    const data = await getProductsGrid();

    return (
        <section className="content-main">
            <div className="content-header">
                <div>
                    <h2 className="content-title card-title">Products grid</h2>
                    <p>Lorem ipsum dolor sit amet.</p>
                </div>
                <div>
                    <Link href="#" className="btn btn-light rounded font-md me-2">Export</Link>
                    <Link href="#" className="btn btn-light rounded font-md me-2">Import</Link>
                    <Link href="#" className="btn btn-primary btn-sm rounded">Create new</Link>
                </div>
            </div>

            <ProductGridOne data={data} />
            
            <Pagination />
        </section>
    );
}