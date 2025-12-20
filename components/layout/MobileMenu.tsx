'use client';
import Link from 'next/link';
import { useState } from 'react';
import { IoClose } from 'react-icons/io5';

export default function MobileMenu() {
    const [isOpen, setIsOpen] = useState(false); // À connecter avec un contexte global plus tard

    // Pour l'instant, on le rend caché par défaut via CSS sauf si activé
    // Dans le template original, c'est géré par une classe .mobile-menu-active ajoutée au body
    return (
        <div className={`mobile-header-active mobile-header-wrapper-style ${isOpen ? 'sidebar-visible' : ''}`}>
            <div className="mobile-header-wrapper-inner">
                <div className="mobile-header-top">
                    <div className="mobile-header-logo">
                        <Link href="/"><img src="/assets/imgs/theme/logo.svg" alt="logo" /></Link>
                    </div>
                    <div className="mobile-menu-close close-style-wrap close-style-position-inherit">
                        <button className="close-style search-close" onClick={() => setIsOpen(false)}>
                            <IoClose />
                        </button>
                    </div>
                </div>
                <div className="mobile-header-content-area">
                    <div className="mobile-menu-wrap mobile-header-border">
                        <nav>
                            <ul className="mobile-menu font-heading">
                                <li><Link href="/">Home</Link></li>
                                <li><Link href="/shop">Shop</Link></li>
                                <li><Link href="/contact">Contact</Link></li>
                            </ul>
                        </nav>
                    </div>
                </div>
            </div>
        </div>
    );
}