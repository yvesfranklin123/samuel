import Link from "next/link";
import { MdPayment } from "react-icons/md";

export default function LatestOrders() {
    const orders = [
        { id: "#SK2540", name: "Neal Matthews", date: "07 Oct, 2021", total: "$400", status: "Paid", statusClass: "badge-soft-success", method: "Mastercard" },
        { id: "#SK2541", name: "Jamal Burnett", date: "07 Oct, 2021", total: "$380", status: "Chargeback", statusClass: "badge-soft-danger", method: "Visa" },
        { id: "#SK2542", name: "Juan Mitchell", date: "06 Oct, 2021", total: "$384", status: "Paid", statusClass: "badge-soft-success", method: "Paypal" },
        { id: "#SK2543", name: "Barry Dick", date: "05 Oct, 2021", total: "$412", status: "Paid", statusClass: "badge-soft-success", method: "Mastercard" },
        { id: "#SK2544", name: "Ronald Taylor", date: "04 Oct, 2021", total: "$404", status: "Refund", statusClass: "badge-soft-warning", method: "Visa" },
        { id: "#SK2545", name: "Jacob Hunter", date: "04 Oct, 2021", total: "$392", status: "Paid", statusClass: "badge-soft-success", method: "Paypal" },
    ];

    return (
        <div className="card mb-4">
            <header className="card-header">
                <h4 className="card-title">Latest orders</h4>
                <div className="row align-items-center">
                    <div className="col-md-3 col-12 me-auto mb-md-0 mb-3">
                        <div className="custom_select">
                            <select className="form-select select-nice" aria-label="Category">
                                <option>All Categories</option>
                                <option>Women&apos;s Clothing</option>
                                <option>Men&apos;s Clothing</option>
                                <option>Cellphones</option>
                                <option>Computer & Office</option>
                                <option>Consumer Electronics</option>
                                <option>Jewelry & Accessories</option>
                                <option>Home & Garden</option>
                                <option>Luggage & Bags</option>
                                <option>Shoes</option>
                                <option>Mother & Kids</option>
                            </select>
                        </div>
                    </div>
                    <div className="col-md-2 col-6">
                        <input type="date" defaultValue="2021-05-02" className="form-control" />
                    </div>
                    <div className="col-md-2 col-6">
                        <div className="custom_select">
                            <select className="form-select select-nice" aria-label="Status">
                                <option>Status</option>
                                <option>All</option>
                                <option>Paid</option>
                                <option>Chargeback</option>
                                <option>Refund</option>
                            </select>
                        </div>
                    </div>
                </div>
            </header>
            <div className="card-body">
                <div className="table-responsive">
                    <table className="table align-middle table-nowrap mb-0">
                        <thead className="table-light">
                            <tr>
                                <th scope="col" className="text-center">
                                    <div className="form-check align-middle">
                                        <input className="form-check-input" type="checkbox" id="transactionCheck01" />
                                        <label className="form-check-label" htmlFor="transactionCheck01"></label>
                                    </div>
                                </th>
                                <th className="align-middle" scope="col">Order ID</th>
                                <th className="align-middle" scope="col">Billing Name</th>
                                <th className="align-middle" scope="col">Date</th>
                                <th className="align-middle" scope="col">Total</th>
                                <th className="align-middle" scope="col">Payment Status</th>
                                <th className="align-middle" scope="col">Payment Method</th>
                                <th className="align-middle" scope="col">View Details</th>
                            </tr>
                        </thead>
                        <tbody>
                            {orders.map((order, i) => (
                                <tr key={i}>
                                    <td className="text-center">
                                        <div className="form-check">
                                            <input className="form-check-input" type="checkbox" id={`transactionCheck${i+2}`} />
                                            <label className="form-check-label" htmlFor={`transactionCheck${i+2}`}></label>
                                        </div>
                                    </td>
                                    <td><Link href="#" className="fw-bold">{order.id}</Link></td>
                                    <td>{order.name}</td>
                                    <td>{order.date}</td>
                                    <td>{order.total}</td>
                                    <td>
                                        <span className={`badge badge-pill ${order.statusClass}`}>
                                            {order.status}
                                        </span>
                                    </td>
                                    <td>
                                        <MdPayment className="font-xxl text-muted mr-5" style={{verticalAlign: 'middle'}}/> {order.method}
                                    </td>
                                    <td>
                                        <Link href="#" className="btn btn-xs"> View details</Link>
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