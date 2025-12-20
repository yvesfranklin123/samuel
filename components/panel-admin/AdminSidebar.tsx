'use client';
import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useAdminContext } from "./AdminProvider";
import { 
    MdHome, 
    MdShoppingBag, 
    MdShoppingCart, 
    MdStore, 
    MdAddBox, 
    MdMonetizationOn, 
    MdPerson, 
    MdComment, 
    MdStars, 
    MdPieChart, 
    MdSettings, 
    MdLocalOffer,
    MdMenuOpen
} from "react-icons/md";

export default function AdminSidebar() {
    const pathname = usePathname();
    const [openMenu, setOpenMenu] = useState<string | null>(null);
    
    const { toggleSidebar } = useAdminContext(); 

    const toggleSubMenu = (menuName: string) => {
        setOpenMenu(openMenu === menuName ? null : menuName);
    };

    const menuItems = [
        { 
            name: "Dashboard", 
            href: "/panel-admin", 
            icon: <MdHome />, 
            hasSubmenu: false 
        },
        { 
            name: "Products", 
            href: "#", 
            icon: <MdShoppingBag />, 
            hasSubmenu: true,
            subMenuKey: "products",
            subItems: [
                { name: "Product List", href: "/panel-admin/products" },
                { name: "Product Grid", href: "/panel-admin/products/grid" },
                { name: "Categories", href: "/panel-admin/categories" },
                { name: "product create", href: "/panel-admin/products/create" },
            ]
        },
        { 
            name: "Orders", 
            href: "#", 
            icon: <MdShoppingCart />, 
            hasSubmenu: true,
            subMenuKey: "orders",
            subItems: [
                { name: "Order list 1", href: "/panel-admin/orders" },
                { name: "Order list 2", href: "/panel-admin/orders/list-2" },
                { name: "Order detail", href: "/panel-admin/orders/detail" },
            ]
        },
        { 
            name: "Sellers", 
            href: "#", 
            icon: <MdStore />, 
            hasSubmenu: true,
            subMenuKey: "sellers",
            subItems: [
                { name: "Sellers cards", href: "/panel-admin/sellers" },
                { name: "Sellers list", href: "/panel-admin/sellers/list" },
                { name: "Seller profile", href: "/panel-admin/sellers/profile" },
            ]
        },

        { 
            name: "Transactions", 
            href: "#", 
            icon: <MdMonetizationOn />, 
            hasSubmenu: true,
            subMenuKey: "transactions",
            subItems: [
                { name: "Transaction 1", href: "/panel-admin/transactions" },
                { name: "Transaction 2", href: "/panel-admin/transactions/2" },
            ]
        },
        { 
            name: "Account", 
            href: "#", 
            icon: <MdPerson />, 
            hasSubmenu: true,
            subMenuKey: "account",
            subItems: [
                { name: "User login", href: "/panel-admin/login" },
                { name: "User registration", href: "/panel-admin/register" },
                { name: "Error 404", href: "/panel-admin/404" },
            ]
        },
        { 
            name: "Reviews", 
            href: "/panel-admin/reviews", 
            icon: <MdComment />, 
            hasSubmenu: false 
        },
        { 
            name: "Brands", 
            href: "/panel-admin/brands", 
            icon: <MdStars />, 
            hasSubmenu: false 
        },
        { 
            name: "Statistics", 
            href: "/panel-admin/statistics", 
            icon: <MdPieChart />, 
            hasSubmenu: false 
        },
    ];

    return (
        <aside className="navbar-aside" id="offcanvas_aside">
            <div className="aside-top">
                <Link href="/panel-admin" className="brand-wrap">
                    <img src="/admin-assets/imgs/theme/logo.svg" className="logo" alt="Nest Dashboard" />
                </Link>
                <div>
                    <button className="btn btn-icon btn-aside-minimize" onClick={toggleSidebar}>
                        <MdMenuOpen className="text-muted material-icons md-menu_open" />
                    </button>
                </div>
            </div>
            <nav>
                <ul className="menu-aside">
                    {menuItems.map((item, index) => (
                        <li 
                            className={`menu-item ${pathname === item.href || (item.hasSubmenu && pathname.startsWith(item.subItems?.[0]?.href.split('/').slice(0, 3).join('/') || '')) ? 'active' : ''} ${item.hasSubmenu ? 'has-submenu' : ''}`} 
                            key={index}
                        >
                            {item.hasSubmenu ? (
                                <>
                                    <a 
                                        className="menu-link" 
                                        href="#"
                                        onClick={(e) => { e.preventDefault(); toggleSubMenu(item.subMenuKey!); }}
                                    >
                                        <i className="icon">{item.icon}</i>
                                        <span className="text">{item.name}</span>
                                    </a>
                                    <div className={`submenu ${openMenu === item.subMenuKey ? 'd-block' : ''}`}>
                                        {item.subItems?.map((sub, i) => (
                                            <Link key={i} href={sub.href} className={pathname === sub.href ? 'active' : ''}>
                                                {sub.name}
                                            </Link>
                                        ))}
                                    </div>
                                </>
                            ) : (
                                <Link className="menu-link" href={item.href}>
                                    <i className="icon">{item.icon}</i>
                                    <span className="text">{item.name}</span>
                                </Link>
                            )}
                        </li>
                    ))}
                </ul>
                <hr />
                <ul className="menu-aside">
                    {/* --- CORRECTION ICI : Ajout de l'événement onClick et de la classe dynamique --- */}
                    <li className={`menu-item has-submenu ${pathname.startsWith('/panel-admin/settings') ? 'active' : ''}`}>
                        <a 
                            className="menu-link" 
                            href="#"
                            onClick={(e) => { e.preventDefault(); toggleSubMenu("settings"); }}
                        >
                            <i className="icon"><MdSettings /></i>
                            <span className="text">Settings</span>
                        </a>
                        <div className={`submenu ${openMenu === "settings" ? 'd-block' : ''}`}>
                            <Link href="/panel-admin/settings/1" className={pathname === "/panel-admin/settings/1" ? 'active' : ''}>Setting sample 1</Link>
                            <Link href="/panel-admin/settings/2" className={pathname === "/panel-admin/settings/2" ? 'active' : ''}>Setting sample 2</Link>
                        </div>
                    </li>
                    {/* ------------------------------------------------------------------------------- */}
                    
                    <li className="menu-item">
                        <Link className="menu-link" href="/panel-admin/blank">
                            <i className="icon"><MdLocalOffer /></i>
                            <span className="text"> Starter page </span>
                        </Link>
                    </li>
                </ul>
                <br />
                <br />
            </nav>
        </aside>
    );
}