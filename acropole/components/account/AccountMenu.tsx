'use client';
import Link from 'next/link';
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
    const menuItems = [
        // On mappe les icônes React aux classes du template original pour garder le style
        { id: 'dashboard', label: 'Dashboard', icon: <IoSettingsOutline /> },
        { id: 'orders', label: 'Orders', icon: <IoBagOutline /> },
        { id: 'track-orders', label: 'Track Your Order', icon: <IoCartOutline /> },
        { id: 'address', label: 'My Address', icon: <IoLocationOutline /> },
        { id: 'account-detail', label: 'Account Details', icon: <IoPersonOutline /> },
    ];

    return (
        <div className="dashboard-menu">
            <ul className="nav flex-column" role="tablist">
                {menuItems.map((item) => (
                    <li className="nav-item" key={item.id}>
                        <a
                            className={`nav-link ${activeTab === item.id ? 'active' : ''}`}
                            onClick={(e) => {
                                e.preventDefault(); // Empêche le rechargement de la page
                                setActiveTab(item.id);
                            }}
                            href={`#${item.id}`} // Garde le curseur "pointer"
                            aria-controls={item.id}
                            aria-selected={activeTab === item.id}
                            style={{ cursor: 'pointer', display: 'flex', alignItems: 'center' }}
                        >
                            {/* La classe mr-10 est importante pour l'espacement original */}
                            <span className="mr-10" style={{ fontSize: '1.2rem', display: 'flex' }}>
                                {item.icon}
                            </span>
                            {item.label}
                        </a>
                    </li>
                ))}
                
                {/* Bouton Logout séparé car c'est souvent un vrai lien vers la page de login */}
                <li className="nav-item">
                    <Link href="/login" className="nav-link" style={{ display: 'flex', alignItems: 'center' }}>
                        <span className="mr-10" style={{ fontSize: '1.2rem', display: 'flex' }}>
                            <IoLogOutOutline />
                        </span>
                        Logout
                    </Link>
                </li>
            </ul>
        </div>
    );
}