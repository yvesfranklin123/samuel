import Link from "next/link";
import ProductListView, { Product } from "@/components/panel-admin/products/ProductListView";
import Pagination from "@/components/panel-admin/Pagination";

async function getProducts() {
    // Simulation API
    const products: Product[] = [
        { id: "1", name: "Seeds of Change Organic Quinoa", price: "$34.50", status: "Active", date: "02.11.2021", img: "1.jpg" },
        { id: "2", name: "All Natural Italian-Style Chicken", price: "$990.99", status: "Active", date: "02.11.2021", img: "2.jpg" },
        { id: "3", name: "Gortons Beer Battered Fish Fillets", price: "$76.99", status: "Archived", date: "02.11.2021", img: "3.jpg" },
        { id: "4", name: "Foster Farms Takeout Crispy Buffalo", price: "$18.00", status: "Active", date: "02.11.2021", img: "4.jpg" },
        { id: "5", name: "Blue Diamond Almonds Lightly Salted", price: "$76.99", status: "Disabled", date: "02.11.2021", img: "3.jpg" }, // image réutilisée
    ];
    return products;
}

export default async function ProductListPage() {
    const data = await getProducts();

    return (
        <section className="content-main">
            <div className="content-header">
                <div>
                    <h2 className="content-title card-title">Products List</h2>
                    <p>Lorem ipsum dolor sit amet.</p>
                </div>
                <div>
                    <Link href="#" className="btn btn-light rounded font-md me-2">Export</Link>
                    <Link href="#" className="btn btn-light rounded font-md me-2">Import</Link>
                    <Link href="#" className="btn btn-primary btn-sm rounded">Create new</Link>
                </div>
            </div>

            <ProductListView data={data} />
            
            <Pagination />
        </section>
    );
}