import OrderTableOne, { OrderOne } from "@/components/panel-admin/orders/OrderTableOne";
import Pagination from "@/components/panel-admin/Pagination";

// Simulation API
async function getOrders() {
    const orders: OrderOne[] = [
        { id: "0901", name: "Marvin McKinney", email: "marvin@example.com", total: "$9.00", status: "Pending", date: "03.12.2020" },
        { id: "2323", name: "Leslie Alexander", email: "leslie@example.com", total: "$46.61", status: "Pending", date: "21.02.2020" },
        { id: "1233", name: "Esther Howard", email: "esther@example.com", total: "$12.00", status: "Canceled", date: "03.07.2020" },
        { id: "2324", name: "Jenny Wilson", email: "jenny@example.com", total: "$589.99", status: "Received", date: "22.05.2020" },
        { id: "2112", name: "Marvin McKinney", email: "marvin@example.com", total: "$16.58", status: "Received", date: "23.04.2020" },
    ];
    return orders;
}

export default async function OrdersPageOne() {
    const data = await getOrders();

    return (
        <section className="content-main">
            <div className="content-header">
                <div>
                    <h2 className="content-title card-title">Order List 1</h2>
                    <p>Lorem ipsum dolor sit amet.</p>
                </div>
                <div>
                    <input type="text" placeholder="Search order ID" className="form-control bg-white" />
                </div>
            </div>

            <OrderTableOne data={data} />
            
            <Pagination />
        </section>
    );
}