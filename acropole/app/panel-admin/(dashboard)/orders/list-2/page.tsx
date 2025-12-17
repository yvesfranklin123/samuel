import OrderTableTwo, { OrderTwo } from "@/components/panel-admin/orders/OrderTableTwo";
import Pagination from "@/components/panel-admin/Pagination";

async function getOrdersTwo() {
    const orders: OrderTwo[] = [
        { id: "452", customerName: "Devon Lane", price: "$948.55", status: "Received", date: "07.05.2020" },
        { id: "789", customerName: "Guy Hawkins", price: "$0.00", status: "Cancelled", date: "25.05.2020" },
        { id: "478", customerName: "Leslie Alexander", price: "$293.01", status: "Pending", date: "18.05.2020" },
        { id: "589", customerName: "Albert Flores", price: "$105.55", status: "Pending", date: "07.02.2020" },
    ];
    return orders;
}

export default async function OrdersPageTwo() {
    const data = await getOrdersTwo();

    return (
        <section className="content-main">
            <div className="content-header">
                <div>
                    <h2 className="content-title card-title">Order List 2</h2>
                    <p>Lorem ipsum dolor sit amet.</p>
                </div>
            </div>

            <OrderTableTwo data={data} />
            
            <Pagination />
        </section>
    );
}