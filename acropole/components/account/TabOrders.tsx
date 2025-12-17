import Link from "next/link";

export default function TabOrders() {
    return (
        <div className="card">
            <div className="card-header">
                <h3 className="mb-0">Your Orders</h3>
            </div>
            <div className="card-body">
                <div className="table-responsive">
                    <table className="table">
                        <thead>
                            <tr>
                                <th>Order</th>
                                <th>Date</th>
                                <th>Status</th>
                                <th>Total</th>
                                <th>Actions</th>
                            </tr>
                        </thead>
                        <tbody>
                            <tr>
                                <td>#1357</td>
                                <td>March 45, 2020</td>
                                <td><span className="text-warning">Processing</span></td>
                                <td>$125.00 for 2 item</td>
                                <td><Link href="#" className="btn-small d-block">View</Link></td>
                            </tr>
                            <tr>
                                <td>#2468</td>
                                <td>June 29, 2020</td>
                                <td><span className="text-success">Completed</span></td>
                                <td>$364.00 for 5 item</td>
                                <td><Link href="#" className="btn-small d-block">View</Link></td>
                            </tr>
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
}