import OrderDetail from "@/components/panel-admin/orders/OrderDetail";

// Simulation récupération d'UNE commande
async function getOrder() {
    return {
        id: "3453012",
        date: "Wed, Aug 13, 2020, 4:34PM",
        status: "new",
        customer: {
            name: "John Alexander",
            email: "alex@example.com",
            phone: "+998 99 22123456"
        },
        shipping: {
            method: "Fargo express",
            payment: "card"
        },
        delivery: {
            city: "Tashkent, Uzbekistan",
            address: "Block A, House 123, Floor 2",
            poBox: "Po Box 10000"
        },
        items: [
            { name: "Haagen-Dazs Caramel Cone Ice", price: 44.25, qty: 2, img: "1.jpg" },
            { name: "Seeds of Change Organic", price: 7.50, qty: 2, img: "2.jpg" },
            { name: "All Natural Italian-Style", price: 43.50, qty: 2, img: "3.jpg" },
            { name: "Sweet & Salty Kettle Corn", price: 99.00, qty: 3, img: "4.jpg" },
        ],
        totals: {
            subtotal: "973.35",
            shipping: "10.00",
            grandTotal: "983.00"
        }
    };
}

export default async function OrderDetailPage() {
    const orderData = await getOrder();

    return (
        <section className="content-main">
            <div className="content-header">
                <div>
                    <h2 className="content-title card-title">Order detail</h2>
                    <p>Details for Order ID: {orderData.id}</p>
                </div>
            </div>

            <OrderDetail order={orderData} />
            
        </section>
    );
}