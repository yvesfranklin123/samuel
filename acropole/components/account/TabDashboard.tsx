import Link from "next/link";

export default function TabDashboard() {
    return (
        <div className="card">
            <div className="card-header">
                <h3 className="mb-0">Hello Rosie!</h3>
            </div>
            <div className="card-body">
                <p>
                    From your account dashboard. you can easily check &amp; view your <Link href="#" className="text-brand">recent orders</Link>,<br />
                    manage your <Link href="#" className="text-brand">shipping and billing addresses</Link> and <Link href="#" className="text-brand">edit your password and account details.</Link>
                </p>
            </div>
        </div>
    );
}