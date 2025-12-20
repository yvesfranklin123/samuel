'use client';

import Link from "next/link";
import { useAuth } from '@/contexts/AuthContext'; // 1. Import du contexte

export default function TabDashboard() {
    // 2. Récupération de l'utilisateur
    const { user, logout } = useAuth();

    return (
        <div className="card">
            <div className="card-header">
                {/* 3. Affichage dynamique */}
                <h3 className="mb-0">Hello {user?.firstName || 'User'}!</h3>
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