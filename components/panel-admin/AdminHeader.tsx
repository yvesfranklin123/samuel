'use client';

import { useState } from "react";
import Link from "next/link";
import { useAdminContext } from "./AdminProvider";
import { 
    MdSearch, 
    MdNotifications, 
    MdApps, 
    MdNightsStay, 
    MdWbSunny, 
    MdPublic, 
    MdCast,
    MdPermIdentity,
    MdSettings,
    MdAccountBalanceWallet,
    MdReceipt,
    MdHelpOutline,
    MdExitToApp
} from "react-icons/md";

export default function AdminHeader() {
    const { toggleSidebar, darkMode, toggleDarkMode } = useAdminContext();
    
    // États pour gérer l'ouverture des menus déroulants (Dropdowns)
    const [isLangOpen, setIsLangOpen] = useState(false);
    const [isProfileOpen, setIsProfileOpen] = useState(false);

    // Fonction pour gérer le plein écran
    const handleFullScreen = () => {
        if (!document.fullscreenElement) {
            document.documentElement.requestFullscreen();
        } else {
            if (document.exitFullscreen) {
                document.exitFullscreen();
            }
        }
    };

    return (
        <header className="main-header navbar">
            <div className="col-search">
                <form className="searchform">
                    <div className="input-group">
                        <input list="search_terms" type="text" className="form-control" placeholder="Search term" />
                        <button className="btn btn-light bg" type="button">
                            <MdSearch className="material-icons md-search" />
                        </button>
                    </div>
                    {/* Liste de suggestions comme dans le HTML original */}
                    <datalist id="search_terms">
                        <option value="Products"></option>
                        <option value="New orders"></option>
                        <option value="Apple iphone"></option>
                        <option value="Ahmed Hassan"></option>
                    </datalist>
                </form>
            </div>
            
            <div className="col-nav">
                {/* Bouton Hamburger Mobile */}
                <button className="btn btn-icon btn-mobile me-auto" onClick={toggleSidebar}>
                    <MdApps className="material-icons md-apps" />
                </button>
                
                <ul className="nav">
                    {/* Notifications */}
                    <li className="nav-item">
                        <a className="nav-link btn-icon" href="#">
                            <MdNotifications className="material-icons md-notifications animation-shake" />
                            <span className="badge rounded-pill">3</span>
                        </a>
                    </li>
                    
                    {/* Dark Mode Toggle */}
                    <li className="nav-item">
                        <a className="nav-link btn-icon darkmode" href="#" onClick={(e) => { e.preventDefault(); toggleDarkMode(); }}>
                            {darkMode ? (
                                <MdWbSunny className="material-icons md-nights_stay" /> 
                            ) : (
                                <MdNightsStay className="material-icons md-nights_stay" />
                            )}
                        </a>
                    </li>

                    {/* Fullscreen Toggle */}
                    <li className="nav-item">
                        <a href="#" className="requestfullscreen nav-link btn-icon" onClick={(e) => { e.preventDefault(); handleFullScreen(); }}>
                            <MdCast className="material-icons md-cast" />
                        </a>
                    </li>

                    {/* Dropdown Langue */}
                    <li className={`dropdown nav-item ${isLangOpen ? 'show' : ''}`}>
                        <a 
                            className="dropdown-toggle" 
                            href="#" 
                            id="dropdownLanguage" 
                            aria-expanded={isLangOpen}
                            onClick={(e) => { e.preventDefault(); setIsLangOpen(!isLangOpen); setIsProfileOpen(false); }}
                        >
                            <MdPublic className="material-icons md-public" />
                        </a>
                        <div className={`dropdown-menu dropdown-menu-end ${isLangOpen ? 'show' : ''}`} aria-labelledby="dropdownLanguage">
                            <a className="dropdown-item text-brand" href="#"><img src="/admin-assets/imgs/theme/flag-us.png" alt="English" style={{marginRight: '8px'}} />English</a>
                            <a className="dropdown-item" href="#"><img src="/admin-assets/imgs/theme/flag-fr.png" alt="Français" style={{marginRight: '8px'}} />Français</a>
                            <a className="dropdown-item" href="#"><img src="/admin-assets/imgs/theme/flag-jp.png" alt="Français" style={{marginRight: '8px'}} />日本語</a>
                            <a className="dropdown-item" href="#"><img src="/admin-assets/imgs/theme/flag-cn.png" alt="Français" style={{marginRight: '8px'}} />中国人</a>
                        </div>
                    </li>

                    {/* Dropdown Profil */}
                    <li className={`dropdown nav-item ${isProfileOpen ? 'show' : ''}`}>
                        <a 
                            className="dropdown-toggle" 
                            href="#" 
                            id="dropdownAccount" 
                            aria-expanded={isProfileOpen}
                            onClick={(e) => { e.preventDefault(); setIsProfileOpen(!isProfileOpen); setIsLangOpen(false); }}
                        > 
                            <img className="img-xs rounded-circle" src="/admin-assets/imgs/people/avatar-2.png" alt="User" />
                        </a>
                        <div className={`dropdown-menu dropdown-menu-end ${isProfileOpen ? 'show' : ''}`} aria-labelledby="dropdownAccount">
                            <a className="dropdown-item" href="#"><MdPermIdentity className="material-icons" style={{marginRight: '8px', verticalAlign: 'middle'}}/>Edit Profile</a>
                            <a className="dropdown-item" href="#"><MdSettings className="material-icons" style={{marginRight: '8px', verticalAlign: 'middle'}}/>Account Settings</a>
                            <a className="dropdown-item" href="#"><MdAccountBalanceWallet className="material-icons" style={{marginRight: '8px', verticalAlign: 'middle'}}/>Wallet</a>
                            <a className="dropdown-item" href="#"><MdReceipt className="material-icons" style={{marginRight: '8px', verticalAlign: 'middle'}}/>Billing</a>
                            <a className="dropdown-item" href="#"><MdHelpOutline className="material-icons" style={{marginRight: '8px', verticalAlign: 'middle'}}/>Help center</a>
                            <div className="dropdown-divider"></div>
                            <Link className="dropdown-item text-danger" href="/panel-admin/login"><MdExitToApp className="material-icons" style={{marginRight: '8px', verticalAlign: 'middle'}}/>Logout</Link>
                        </div>
                    </li>
                </ul>
            </div>
        </header>
    );
}