'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/contexts/AuthContext';
import { useBasket } from '@/contexts/BasketContext'; // <--- IMPORT DU PANIER
import { ShopService } from '@/services/shop.service'; 
import { 
    IoSearchOutline, 
    IoAddOutline, 
    IoRemoveOutline,
    IoLocationOutline,
    IoChevronForward 
} from "react-icons/io5";

// COULEUR DE LA MARQUE
const brandColor = '#721c24';
const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000';

export default function Header() {
    const { user, isAuthenticated, logout } = useAuth();
    const { basketItems } = useBasket(); // <--- RÉCUPÉRATION DU PANIER
    const router = useRouter();

    const [isSticky, setIsSticky] = useState(false);
    const [isCategoryOpen, setIsCategoryOpen] = useState(false);
    
    // États pour le menu mobile
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
    const [activeMobileSubMenu, setActiveMobileSubMenu] = useState<string | null>(null);

    // --- ÉTAT POUR LES CATÉGORIES (API) ---
    const [categories, setCategories] = useState<any[]>([]);
    const [isLoadingCategories, setIsLoadingCategories] = useState(true);

    // --- HELPER POUR L'IMAGE CATÉGORIE ---
    const getCategoryImg = (cat: any) => {
        let url = cat.imageUrl || cat.ImageUrl || cat.pictureUrl || cat.PictureUrl;
        if (!url) return "/assets/imgs/theme/icons/category-1.svg";
        if (url.startsWith('http') || url.startsWith('data:')) return url;
        url = url.replace(/\\/g, '/').replace('~', '');
        const cleanPath = url.startsWith('/') ? url : `/${url}`;
        return `${API_BASE_URL}${cleanPath}`;
    };

    // --- CHARGEMENT ET FUSION DES CATÉGORIES ET SOUS-CATÉGORIES ---
    useEffect(() => {
        const fetchCategories = async () => {
            try {
                setIsLoadingCategories(true);
                const [parentsData, subsData] = await Promise.all([
                    ShopService.getCategories(),
                    ShopService.getSubCategories()
                ]);

                const parents = Array.isArray(parentsData) ? parentsData : (parentsData.data || []);
                const subs = Array.isArray(subsData) ? subsData : (subsData.data || []);

                const mergedCategories = parents.map((parent: any) => {
                    const myChildren = subs.filter((sub: any) => {
                        const parentRef = sub.categoryId ?? sub.CategoryId;
                        const parentId = parent.id ?? parent.Id;
                        return String(parentRef) === String(parentId);
                    });
                    return { ...parent, children: myChildren };
                });

                setCategories(mergedCategories);

            } catch (error) {
                console.error("Erreur chargement catégories:", error);
            } finally {
                setIsLoadingCategories(false);
            }
        };

        fetchCategories();
    }, []);

    // Gestion du Scroll Sticky
    useEffect(() => {
        const handleScroll = () => {
            const scrollTop = window.scrollY;
            setIsSticky(scrollTop > 100);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    // Gestion du Overflow Mobile
    useEffect(() => {
        if (isMobileMenuOpen) {
            document.body.style.overflow = 'hidden';
            document.body.classList.add('mobile-menu-active');
        } else {
            document.body.style.overflow = 'auto';
            document.body.classList.remove('mobile-menu-active');
        }
    }, [isMobileMenuOpen]);

    const toggleCategories = () => setIsCategoryOpen(!isCategoryOpen);
    const openMobileMenu = () => setIsMobileMenuOpen(true);
    const closeMobileMenu = () => setIsMobileMenuOpen(false);
    
    const toggleMobileSubMenu = (menuId: string) => {
        if (activeMobileSubMenu === menuId) setActiveMobileSubMenu(null);
        else setActiveMobileSubMenu(menuId);
    };

    const handleLogout = () => {
        logout();
        closeMobileMenu(); 
        router.push('/login');
    };

    return (
        <>
            {/* --- STYLES SURCHARGÉS --- */}
            <style jsx global>{`
                .text-brand { color: ${brandColor} !important; }
                .header-bottom-bg-color, .header-bottom.stick {
                    background-color: #fff !important;
                    border-bottom: 1px solid #ececec;
                }
                .pro-count.blue { background-color: ${brandColor} !important; }
                .main-menu > nav > ul > li > a.active { color: ${brandColor} !important; }
                .main-menu > nav > ul > li > a:hover { color: ${brandColor} !important; }
                .categories-button-active { background-color: ${brandColor} !important; }
                .burger-icon-white > span { background-color: ${brandColor} !important; }
                .mobile-search form button { background-color: ${brandColor} !important; }

                /* RECHERCHE */
                .search-style-2 {
                    width: auto !important;
                    min-width: 450px !important; 
                    max-width: 650px !important; 
                    background-color: #fff !important;
                    border: 2px solid ${brandColor} !important;
                    border-radius: 5px !important;
                    height: 50px !important;
                    padding: 0 !important;
                    overflow: hidden !important;
                    display: flex !important;
                    align-items: center !important;
                }
                .search-style-2 form {
                    display: flex !important;
                    width: 100% !important;
                    height: 100% !important;
                    margin: 0 !important;
                    padding: 0 !important;
                    border: none !important;
                    align-items: center !important;
                }
                .search-style-2 form input {
                    flex-grow: 1 !important;
                    height: 100% !important;
                    border: none !important;
                    padding-left: 20px !important;
                    font-size: 16px;
                    margin: 0 !important;
                    background-color: transparent !important;
                    box-shadow: none !important;
                }
                .search-style-2 form button { 
                    width: 60px !important;
                    height: 100% !important;
                    background-color: ${brandColor} !important;
                    border: none !important;
                    margin: 0 !important;
                    padding: 0 !important;
                    color: #fff !important;
                    display: flex !important;
                    align-items: center !important;
                    justify-content: center !important;
                    cursor: pointer !important;
                    border-radius: 0 !important;
                }
                .search-style-2 form button:hover {
                    background-color: ${brandColor} !important;
                    opacity: 0.9 !important;
                }

                /* --- MENU DÉROULANT DES CATÉGORIES (Desktop) --- */
                .categori-dropdown-inner ul li { 
                    position: relative; 
                    padding: 0;
                }
                .categori-dropdown-inner ul li > a {
                    display: flex;
                    align-items: center;
                    justify-content: space-between; 
                    padding: 10px 20px !important;
                    width: 100%;
                }
                
                /* Le panneau des sous-catégories */
                .sub-category-dropdown {
                    display: none;
                    position: absolute;
                    left: 100%;
                    top: 0;
                    width: 250px;
                    min-height: 100%;
                    background: #fff;
                    box-shadow: 0 5px 15px rgba(0,0,0,0.1);
                    border: 1px solid #ececec;
                    border-left: 2px solid ${brandColor};
                    padding: 15px 0;
                    z-index: 999;
                }
                
                .categori-dropdown-inner ul li:hover .sub-category-dropdown { 
                    display: block; 
                }
                
                .sub-category-dropdown ul li { padding: 0 20px; }
                .sub-category-dropdown ul li a {
                    padding: 8px 0 !important;
                    display: block;
                    font-size: 14px;
                    color: #7E7E7E;
                    transition: all 0.3s;
                }
                .sub-category-dropdown ul li a:hover {
                    color: ${brandColor} !important;
                    transform: translateX(5px);
                }
            `}</style>

            {/* --- MENU MOBILE --- */}
            <div className={`mobile-header-active mobile-header-wrapper-style ${isMobileMenuOpen ? 'sidebar-visible' : ''}`}>
                <div className="mobile-header-wrapper-inner">
                    <div className="mobile-header-top">
                        <div className="mobile-header-logo">
                            <Link href="/">
                                <Image src="/assets/imgs/theme/logo.svg" alt="Acropole" width={150} height={40} />
                            </Link>
                        </div>
                        <div className="mobile-menu-close close-style-wrap close-style-position-inherit">
                            <button className="close-style search-close" onClick={closeMobileMenu}>
                                <i className="icon-top"></i>
                                <i className="icon-bottom"></i>
                            </button>
                        </div>
                    </div>
                    
                    <div className="mobile-header-content-area">
                        <div className="mobile-search search-style-3 mobile-header-border">
                            <form action="#">
                                <input type="text" placeholder="Rechercher..." />
                                <button type="submit"><IoSearchOutline /></button>
                            </form>
                        </div>
                        
                        <div className="mobile-menu-wrap mobile-header-border">
                            <nav>
                                <ul className="mobile-menu font-heading">
                                    <li className={activeMobileSubMenu === 'Home' ? 'active' : ''}>
                                        <Link href="/">Accueil</Link>
                                    </li>
                                    
                                    {/* --- BOUCLE CATÉGORIES MOBILE --- */}
                                    {isLoadingCategories ? (
                                        <li><span>Chargement...</span></li>
                                    ) : (
                                        categories.map((cat, index) => (
                                            <li key={cat.id || index} className={activeMobileSubMenu === (cat.id?.toString() || index.toString()) ? 'active' : ''}>
                                                
                                                {(cat.children && cat.children.length > 0) ? (
                                                    <>
                                                        <div className="menu-expand" onClick={() => toggleMobileSubMenu(cat.id?.toString() || index.toString())}>
                                                            {activeMobileSubMenu === (cat.id?.toString() || index.toString()) ? <IoRemoveOutline /> : <IoAddOutline />}
                                                        </div>
                                                        <Link href={`/shop?category=${cat.id}`}>{cat.name}</Link>
                                                        
                                                        <ul className="dropdown" style={{ display: activeMobileSubMenu === (cat.id?.toString() || index.toString()) ? 'block' : 'none' }}>
                                                            {cat.children.map((subItem: any, subIndex: number) => (
                                                                <li key={subItem.id || subIndex}>
                                                                        <Link href={`/shop?category=${subItem.id}`}>{subItem.name}</Link>
                                                                </li>
                                                            ))}
                                                        </ul>
                                                    </>
                                                ) : (
                                                    <Link href={`/shop?category=${cat.id}`}>{cat.name}</Link>
                                                )}
                                            </li>
                                        ))
                                    )}

                                    <li><Link href="/contact">Contact</Link></li>
                                </ul>
                            </nav>
                        </div>
                        
                        <div className="mobile-header-info-wrap">
                            <div className="single-mobile-header-info">
                                <Link href="/contact"><IoLocationOutline /> Nos Boutiques</Link>
                            </div>
                            <div className="single-mobile-header-info">
                                {isAuthenticated && user ? (
                                    <div className="d-flex flex-column">
                                        <Link href="/account" className="mb-2" style={{color: brandColor, fontWeight: 'bold'}}>
                                            <i className="fi-rs-user mr-10"></i>{user.firstName || 'Client'}
                                        </Link>
                                        <button onClick={handleLogout} className="btn-logout-mobile" style={{textAlign:'left', background:'none', border:'none', color:'#253D4E', padding:0, fontSize:'16px'}}>
                                            <i className="fi-rs-sign-out mr-10"></i>Déconnexion
                                        </button>
                                    </div>
                                ) : (
                                    <Link href="/login"><i className="fi-rs-user mr-10"></i>Connexion</Link>
                                )}
                            </div>
                            <div className="single-mobile-header-info">
                                <Link href="#">(+237) 657 24 23 03</Link>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
            {isMobileMenuOpen && <div className="body-overlay-1" onClick={closeMobileMenu} style={{opacity: 1, visibility: 'visible'}}></div>}


            {/* --- HEADER DESKTOP --- */}
            <header className="header-area header-style-1 header-height-2">
                <div className="header-top header-top-ptb-1 d-none d-lg-block">
                    <div className="container">
                        <div className="row align-items-center">
                            <div className="col-xl-3 col-lg-4">
                                <div className="header-info">
                                    <ul>
                                        <li><Link href="/about">À Propos</Link></li>
                                        <li><Link href="/account">Mon Compte</Link></li>
                                        <li><Link href="/shop/wishlist">Favoris</Link></li>
                                        <li><Link href="/shop/order">Commandes</Link></li>
                                    </ul>
                                </div>
                            </div>
                            <div className="col-xl-6 col-lg-4">
                                <div className="text-center">
                                    <div id="news-flash" className="d-inline-block">
                                        <ul className="list-none">
                                            <li className="inline-block mx-2">Livraison 100% sécurisée au Cameroun</li>
                                        </ul>
                                    </div>
                                </div>
                            </div>
                            <div className="col-xl-3 col-lg-4">
                                <div className="header-info header-info-right">
                                    <ul>
                                        <li>Besoin d'aide? <strong className="text-brand"> (+237) 657 24 23 03</strong></li>
                                    </ul>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                <div className="header-middle header-middle-ptb-1 d-none d-lg-block">
                    <div className="container">
                        <div className="header-wrap">
                            <div className="logo logo-width-1">
                                <Link href="/">
                                    <Image src="/assets/imgs/theme/logo.svg" alt="Acropole" width={280} height={78} priority />
                                </Link>
                            </div>
                            
                            <div className="header-right">
                                <div className="search-style-2">
                                    <form action="#">
                                        <input type="text" placeholder="Rechercher un produit..." />
                                        <button type="submit"><IoSearchOutline style={{ fontSize: '26px' }} /></button>
                                    </form>
                                </div>
                                
                                <div className="header-action-right">
                                    <div className="header-action-2">
                                        <div className="header-action-icon-2">
                                            <Link href="/shop/wishlist">
                                                <img className="svgInject" alt="Nest" src="/assets/imgs/theme/icons/icon-heart.svg" />
                                                <span className="pro-count blue">0</span>
                                            </Link>
                                            <Link href="/shop/wishlist"><span className="lable">Favoris</span></Link>
                                        </div>
                                        <div className="header-action-icon-2">
                                            <Link className="mini-cart-icon" href="/shop/cart">
                                                <img alt="Nest" src="/assets/imgs/theme/icons/icon-cart.svg" />
                                                {/* --- MODIFICATION ICI : COMPTEUR DYNAMIQUE --- */}
                                                <span className="pro-count blue">{basketItems.length}</span>
                                            </Link>
                                            <Link href="/shop/cart"><span className="lable">Panier</span></Link>
                                        </div>
                                        <div className="header-action-icon-2">
                                            <Link href="/account">
                                                <img className="svgInject" alt="Nest" src="/assets/imgs/theme/icons/icon-user.svg" />
                                            </Link>
                                            <Link href="/account">
                                                <span className="lable ml-0">
                                                    {isAuthenticated && user ? (
                                                        <span style={{ color: brandColor, fontWeight: 'bold' }}>{user.firstName}</span>
                                                    ) : 'Compte'}
                                                </span>
                                            </Link>
                                            
                                            <div className="cart-dropdown-wrap cart-dropdown-hm2 account-dropdown">
                                                <ul>
                                                    {isAuthenticated && user ? (
                                                        <>
                                                            <li><Link href="/account"><i className="fi fi-rs-user mr-10"></i>Mon Compte</Link></li>
                                                            <li>
                                                                <button onClick={handleLogout} style={{background:'none', border:'none', padding:0, cursor:'pointer', color:'#7E7E7E', display:'flex', alignItems:'center', width:'100%'}}>
                                                                        <i className="fi fi-rs-sign-out mr-10"></i>Déconnexion
                                                                </button>
                                                            </li>
                                                        </>
                                                    ) : (
                                                        <>
                                                            <li><Link href="/login"><i className="fi fi-rs-key mr-10"></i>Connexion</Link></li>
                                                            <li><Link href="/register"><i className="fi fi-rs-user-add mr-10"></i>Inscription</Link></li>
                                                        </>
                                                    )}
                                                </ul>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                <div className={`header-bottom header-bottom-bg-color sticky-bar ${isSticky ? 'stick' : ''}`}>
                    <div className="container">
                        <div className="header-wrap header-space-between position-relative">
                            
                            <div className="logo logo-width-1 d-block d-lg-none">
                                <Link href="/"><Image src="/assets/imgs/theme/logo.svg" alt="logo" width={150} height={40} /></Link>
                            </div>

                            <div className="header-nav d-none d-lg-flex">
                                
                                {/* --- BOUTON CATÉGORIES PRINCIPAL --- */}
                                <div className="main-categori-wrap d-none d-lg-block">
                                    <a 
                                            className={`categories-button-active ${isCategoryOpen ? 'active' : ''}`} 
                                            href="#" 
                                            onClick={(e) => { e.preventDefault(); toggleCategories(); }}
                                    >
                                            <span className="fi-rs-apps"></span> <span className="et">Nos</span> Catégories
                                            <i className="fi-rs-angle-down"></i>
                                    </a>
                                    
                                    <div className={`categories-dropdown-wrap categories-dropdown-active-large font-heading ${isCategoryOpen ? 'd-block opacity-100 visible' : ''}`}>
                                            <div className="d-flex categori-dropdown-inner">
                                                <ul style={{ width: '100%' }}>
                                                    {isLoadingCategories ? (
                                                        <li>Chargement...</li>
                                                    ) : (
                                                        categories.map((cat, idx) => {
                                                            const imgUrl = getCategoryImg(cat);
                                                            // On vérifie les enfants que nous avons injectés manuellement
                                                            const hasChildren = cat.children && cat.children.length > 0;

                                                            return (
                                                                <li key={cat.id || idx}>
                                                                    <Link href={`/shop?category=${cat.id}`} style={{ flex: 1, display: 'flex', alignItems: 'center' }}>
                                                                        <span style={{display:'flex', alignItems:'center'}}>
                                                                                <img src={imgUrl} alt={cat.name} style={{ marginRight: '15px', width: '30px', height: '30px', objectFit:'cover' }} />
                                                                                {cat.name}
                                                                        </span>
                                                                        
                                                                        {hasChildren && <IoChevronForward style={{ color: '#aaa', fontSize: '12px' }} />}
                                                                    </Link>
                                                                    
                                                                    {/* SOUS-MENU (Affiché grâce au CSS :hover) */}
                                                                    {hasChildren && (
                                                                        <div className="sub-category-dropdown">
                                                                                <ul>
                                                                                    {cat.children.map((subItem: any, subIdx: number) => (
                                                                                        <li key={subItem.id || subIdx}>
                                                                                                <Link href={`/shop/?category=${subItem.id}`}>{subItem.name}</Link>
                                                                                        </li>
                                                                                    ))}
                                                                                </ul>
                                                                        </div>
                                                                    )}
                                                                </li>
                                                            );
                                                        })
                                                    )}
                                                </ul>
                                            </div>
                                    </div>
                                </div>
                                
                                <div className="main-menu main-menu-padding-1 main-menu-lh-2 d-none d-lg-block font-heading">
                                    <nav>
                                            <ul>
                                                <li><Link className="active" href="/">Accueil</Link></li>
                                                
                                                {/* Menu Boutique Déroulant */}
                                                <li>
                                                    <Link href="/shop/">Boutique <i className="fi-rs-angle-down"></i></Link>
                                                    <ul className="sub-menu">
                                                        {isLoadingCategories ? (
                                                            <li><a>Chargement...</a></li>
                                                        ) : (
                                                            categories.slice(0, 7).map((cat, idx) => (
                                                                <li key={idx}><Link href={`/shop?category=${cat.id}`}>{cat.name}</Link></li>
                                                            ))
                                                        )}
                                                        <li><Link href="/shop">Voir tout...</Link></li>
                                                    </ul>
                                                </li>

                                                <li><Link href="/about">À Propos</Link></li>
                                                <li><Link href="/contact">Contact</Link></li>
                                            </ul>
                                    </nav>
                                </div>
                            </div>
                            
                            <div className="hotline d-none d-lg-flex">
                                <img src="/assets/imgs/theme/icons/icon-headphone.svg" alt="hotline" />
                                <p>(+237) 657 24 23 03<span>Service Client</span></p>
                            </div>

                            {/* --- AJOUT DU PANIER MOBILE ICI --- */}
                            <div className="header-action-right d-block d-lg-none">
                                <div className="header-action-2">
                                    <div className="header-action-icon-2">
                                        <Link className="mini-cart-icon" href="/shop/cart">
                                            <img alt="Nest" src="/assets/imgs/theme/icons/icon-cart.svg" />
                                            <span className="pro-count blue">{basketItems.length}</span>
                                        </Link>
                                    </div>
                                    <div className="header-action-icon-2">
                                        <div className="burger-icon burger-icon-white" onClick={openMobileMenu}>
                                            <span className="burger-icon-top"></span>
                                            <span className="burger-icon-mid"></span>
                                            <span className="burger-icon-bottom"></span>
                                        </div>
                                    </div>
                                </div>
                            </div>

                        </div>
                    </div>
                </div>
            </header>
        </>
    )
}