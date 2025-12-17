export default function InvoiceTable() {
    return (
        <div className="table-responsive">
            <table className="table table-striped invoice-table">
                <thead className="bg-active">
                    <tr>
                        <th>Item Item</th>
                        <th className="text-center">Unit Price</th>
                        <th className="text-center">Quantity</th>
                        <th className="text-right">Amount</th>
                    </tr>
                </thead>
                <tbody>
                    <tr>
                        <td>
                            <div className="item-desc-1">
                                <span>Field Roast Chao Cheese Creamy Original</span>
                                <small>SKU: FWM15VKT</small>
                            </div>
                        </td>
                        <td className="text-center">$10.99</td>
                        <td className="text-center">1</td>
                        <td className="text-right">$10.99</td>
                    </tr>
                    <tr>
                        <td>
                            <div className="item-desc-1">
                                <span>Blue Diamond Almonds Lightly Salted</span>
                                <small>SKU: FWM15VKT</small>
                            </div>
                        </td>
                        <td className="text-center">$20.00</td>
                        <td className="text-center">3</td>
                        <td className="text-right">$60.00</td>
                    </tr>
                    <tr>
                        <td>
                            <div className="item-desc-1">
                                <span>Fresh Organic Mustard Leaves Bell Pepper</span>
                                <small>SKU: KVM15VK</small>
                            </div>
                        </td>
                        <td className="text-center">$640.00</td>
                        <td className="text-center">1</td>
                        <td className="text-right">$640.00</td>
                    </tr>
                    <tr>
                        <td>
                            <div className="item-desc-1">
                                <span>All Natural Italian-Style Chicken Meatballs</span>
                                <small>SKU: 98HFG</small>
                            </div>
                        </td>
                        <td className="text-center">$240.00</td>
                        <td className="text-center">1</td>
                        <td className="text-right">$240.00</td>
                    </tr>
                    <tr>
                        <td colSpan={3} className="text-end f-w-600">SubTotal</td>
                        <td className="text-right">$1710.99</td>
                    </tr>
                    <tr>
                        <td colSpan={3} className="text-end f-w-600">Tax</td>
                        <td className="text-right">$85.99</td>
                    </tr>
                    <tr>
                        <td colSpan={3} className="text-end f-w-600">Grand Total</td>
                        <td className="text-right f-w-600">$1795.99</td>
                    </tr>
                </tbody>
            </table>
        </div>
    );
}