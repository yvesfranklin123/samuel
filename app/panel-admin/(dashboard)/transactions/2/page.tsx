import TransactionTableTwo, { Transaction } from "@/components/panel-admin/transactions/TransactionTableTwo";
import Pagination from "@/components/panel-admin/Pagination";

async function getTransactionsTwo() {
    // Mêmes données pour l'exemple
    const transactions: Transaction[] = [
        { id: "#456667", paid: "$294.00", method: "Amex", date: "16.12.2020, 14:21", cardImg: "1.png" },
        { id: "#134768", paid: "$294.00", method: "Master card", date: "16.12.2020, 14:21", cardImg: "2.png" },
        { id: "#134768", paid: "$294.00", method: "Paypal", date: "16.12.2020, 14:21", cardImg: "3.png" },
        { id: "#134768", paid: "$294.00", method: "Visa", date: "16.12.2020, 14:21", cardImg: "4.png" },
    ];
    return transactions;
}

export default async function TransactionsPageTwo() {
    const data = await getTransactionsTwo();

    return (
        <section className="content-main">
            <div className="content-header">
                <h2 className="content-title">Transactions 2</h2>
            </div>
            <TransactionTableTwo data={data} />
            <Pagination />
        </section>
    );
}