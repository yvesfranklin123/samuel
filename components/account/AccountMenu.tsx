'use client';

import Link from 'next/link';
import { useRouter } from 'next/navigation'; // Ajout du router
import { useAuth } from '@/contexts/AuthContext'; // Ajout du context
import { 
    IoSettingsOutline, 
    IoBagOutline, 
    IoCartOutline, 
    IoLocationOutline, 
    IoPersonOutline, 
    IoLogOutOutline 
} from "react-icons/io5";

interface AccountMenuProps {
    activeTab: string;
    setActiveTab: (tab: string) => void;
}

export default function AccountMenu({ activeTab, setActiveTab }: AccountMenuProps) {
    const { logout } = useAuth(); // Récupérer la fonction logout
    const router = useRouter();

    const menuItems = [
        { id: 'dashboard', label: 'Dashboard', icon: <IoSettingsOutline /> },
        { id: 'orders', label: 'Orders', icon: <IoBagOutline /> },
        { id: 'track-orders', label: 'Track Your Order', icon: <IoCartOutline /> },
        { id: 'address', label: 'My Address', icon: <IoLocationOutline /> },
        { id: 'account-detail', label: 'Account Details', icon: <IoPersonOutline /> },
    ];

    const handleLogout = (e: React.MouseEvent) => {
        e.preventDefault();
        logout();
        router.push('/login');
    };

    return (
        <div className="dashboard-menu">
            <ul className="nav flex-column" role="tablist">
                {menuItems.map((item) => (
                    <li className="nav-item" key={item.id}>
                        <a
                            className={`nav-link ${activeTab === item.id ? 'active' : ''}`}
                            onClick={(e) => {
                                e.preventDefault();
                                setActiveTab(item.id);
                            }}
                            href={`#${item.id}`}
                            aria-controls={item.id}
                            aria-selected={activeTab === item.id}
                            style={{ cursor: 'pointer', display: 'flex', alignItems: 'center' }}
                        >
                            <span className="mr-10" style={{ fontSize: '1.2rem', display: 'flex' }}>
                                {item.icon}
                            </span>
                            {item.label}
                        </a>
                    </li>
                ))}
                
                {/* Bouton Logout Connecté */}
                <li className="nav-item">
                    <a 
                        href="#" 
                        className="nav-link" 
                        onClick={handleLogout}
                        style={{ display: 'flex', alignItems: 'center' }}
                    >
                        <span className="mr-10" style={{ fontSize: '1.2rem', display: 'flex' }}>
                            <IoLogOutOutline />
                        </span>
                        Logout
                    </a>
                </li>
            </ul>
        </div>
    );
}