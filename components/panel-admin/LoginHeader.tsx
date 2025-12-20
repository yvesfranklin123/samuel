'use client';
import Link from "next/link";
import { useAdminContext } from "./AdminProvider";
import { 
    IoNotificationsOutline, 
    IoMoonOutline, 
    IoSunnyOutline, 
    IoGlobeOutline 
} from "react-icons/io5";

export default function LoginHeader() {
    const { darkMode, toggleDarkMode } = useAdminContext();

    return (
        <header className="main-header style-2 navbar">
            <div className="col-brand">
                <Link href="/" className="brand-wrap">
                    <img src="/admin-assets/imgs/theme/logo.svg" className="logo" alt="Nest Dashboard" />
                </Link>
            </div>
            <div className="col-nav">
                <ul className="nav">
                    <li className="nav-item">
                        <a className="nav-link btn-icon" href="#">
                            <IoNotificationsOutline className="font-xxl"/>
                            <span className="badge rounded-pill">3</span>
                        </a>
                    </li>
                    <li className="nav-item">
                        <a className="nav-link btn-icon darkmode" href="#" onClick={(e) => { e.preventDefault(); toggleDarkMode(); }}>
                             {darkMode ? <IoSunnyOutline className="font-xxl" /> : <IoMoonOutline className="font-xxl" />}
                        </a>
                    </li>
                    <li className="dropdown nav-item">
                        <a className="dropdown-toggle" data-bs-toggle="dropdown" href="#" id="dropdownLanguage" aria-expanded="false"><IoGlobeOutline className="font-xxl"/></a>
                    </li>
                    <li className="dropdown nav-item">
                        <a className="dropdown-toggle" data-bs-toggle="dropdown" href="#" id="dropdownAccount" aria-expanded="false"> 
                            <img className="img-xs rounded-circle" src="/admin-assets/imgs/people/avatar-2.png" alt="User" />
                        </a>
                    </li>
                </ul>
            </div>
        </header>
    );
}