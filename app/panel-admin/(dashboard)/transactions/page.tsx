import TransactionTableOne, { Transaction } from "@/components/panel-admin/transactions/TransactionTableOne";
import Pagination from "@/components/panel-admin/Pagination";

async function getTransactionsOne() {
    const transactions: Transaction[] = [
        { id: "#456667", paid: "$294.00", method: "Amex", date: "16.12.2020, 14:21", cardImg: "1.png" },
        { id: "#134768", paid: "$294.00", method: "Master card", date: "16.12.2020, 14:21", cardImg: "2.png" },
        { id: "#134768", paid: "$294.00", method: "Paypal", date: "16.12.2020, 14:21", cardImg: "3.png" },
        { id: "#134768", paid: "$294.00", method: "Visa", date: "16.12.2020, 14:21", cardImg: "4.png" },
        { id: "#887780", paid: "$294.00", method: "Visa", date: "16.12.2020, 14:21", cardImg: "4.png" },
        { id: "#344556", paid: "$294.00", method: "Visa", date: "16.12.2020, 14:21", cardImg: "4.png" },
        { id: "#134768", paid: "$294.00", method: "Master card", date: "16.12.2020, 14:21", cardImg: "2.png" },
        { id: "#998784", paid: "$294.00", method: "Paypal", date: "16.12.2020, 14:21", cardImg: "3.png" },
    ];
    return transactions;
}

export default async function TransactionsPageOne() {
    const data = await getTransactionsOne();

    return (
        <section className="content-main">
            <div className="content-header">
                <h2 className="content-title">Transactions</h2>
            </div>
            <TransactionTableOne data={data} />
            <Pagination />
        </section>
    );
}