'use client';
import { useState, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { IoChevronDown, IoChevronUp, IoSearchOutline, IoLocationOutline, IoHeartOutline, IoCartOutline, IoPersonOutline, IoGitCompareOutline } from "react-icons/io5";

export default function Header() {
    const [isSticky, setIsSticky] = useState(false);
    const [isCategoryOpen, setIsCategoryOpen] = useState(false);
    const [isMoreCategoriesOpen, setIsMoreCategoriesOpen] = useState(false);

    // Gestion du scroll pour le menu collant
    useEffect(() => {
        const handleScroll = () => {
            const scrollTop = window.scrollY;
            setIsSticky(scrollTop > 100);
        };

        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    // Toggle pour le menu catégories
    const toggleCategories = () => setIsCategoryOpen(!isCategoryOpen);
    
    // Toggle pour "Show more..." dans les catégories
    const toggleMoreCategories = () => setIsMoreCategoriesOpen(!isMoreCategoriesOpen);

    return (
        <header className="header-area header-style-1 header-height-2">
            
            {/* --- TOP BAR --- */}
            <div className="mobile-promotion">
                <span>Grand opening, <strong>up to 15%</strong> off all items. Only <strong>3 days</strong> left</span>
            </div>

            <div className="header-top header-top-ptb-1 d-none d-lg-block">
                <div className="container">
                    <div className="row align-items-center">
                        <div className="col-xl-3 col-lg-4">
                            <div className="header-info">
                                <ul>
                                    <li><Link href="/about">About Us</Link></li>
                                    <li><Link href="/account">My Account</Link></li>
                                    <li><Link href="/shop/wishlist">Wishlist</Link></li>
                                    <li><Link href="/shop/order">Order Tracking</Link></li>
                                </ul>
                            </div>
                        </div>
                        <div className="col-xl-6 col-lg-4">
                            <div className="text-center">
                                <div id="news-flash" className="d-inline-block">
                                    <ul className="list-none">
                                        <li className="inline-block mx-2">100% Secure delivery without contacting the courier</li>
                                    </ul>
                                </div>
                            </div>
                        </div>
                        <div className="col-xl-3 col-lg-4">
                            <div className="header-info header-info-right">
                                <ul>
                                    <li>Need help? Call Us: <strong className="text-brand"> + 1800 900</strong></li>
                                    <li>
                                        <a className="language-dropdown-active" href="#">English <i className="fi-rs-angle-small-down"></i></a>
                                        <ul className="language-dropdown">
                                            <li><a href="#"><Image src="/assets/imgs/theme/flag-fr.png" alt="" width={16} height={11} />Français</a></li>
                                            <li><a href="#"><Image src="/assets/imgs/theme/flag-dt.png" alt="" width={16} height={11} />Deutsch</a></li>
                                            <li><a href="#"><Image src="/assets/imgs/theme/flag-ru.png" alt="" width={16} height={11} />Pусский</a></li>
                                        </ul>
                                    </li>
                                    <li>
                                        <a className="language-dropdown-active" href="#">USD <i className="fi-rs-angle-small-down"></i></a>
                                        <ul className="language-dropdown">
                                            <li><a href="#"><Image src="/assets/imgs/theme/flag-fr.png" alt="" width={16} height={11} />INR</a></li>
                                            <li><a href="#"><Image src="/assets/imgs/theme/flag-dt.png" alt="" width={16} height={11} />MBP</a></li>
                                            <li><a href="#"><Image src="/assets/imgs/theme/flag-ru.png" alt="" width={16} height={11} />EU</a></li>
                                        </ul>
                                    </li>
                                </ul>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* --- HEADER MIDDLE --- */}
            <div className="header-middle header-middle-ptb-1 d-none d-lg-block">
                <div className="container">
                    <div className="header-wrap">
                        <div className="logo logo-width-1">
                            <Link href="/">
                                <Image src="/assets/imgs/theme/logo.svg" alt="logo" width={180} height={50} priority />
                            </Link>
                        </div>
                        <div className="header-right">
                            <div className="search-style-2">
                                <form action="#">
                                    <select className="select-active" aria-label="Select Category">
                                        <option>All Categories</option>
                                        <option>Milks and Dairies</option>
                                        <option>Wines & Alcohol</option>
                                        <option>Clothing & Beauty</option>
                                        <option>Pet Foods & Toy</option>
                                        <option>Fast food</option>
                                        <option>Baking material</option>
                                        <option>Vegetables</option>
                                        <option>Fresh Seafood</option>
                                        <option>Noodles & Rice</option>
                                        <option>Ice cream</option>
                                    </select>
                                    <input type="text" placeholder="Search for items..." />
                                    <button type="submit"><IoSearchOutline /></button>
                                </form>
                            </div>
                            <div className="header-action-right">
                                <div className="header-action-2">
                                    <div className="header-action-icon-2">
                                        <Link href="/shop/compare">
                                            <img className="svgInject" alt="Nest" src="/assets/imgs/theme/icons/icon-compare.svg" />
                                            <span className="pro-count blue">3</span>
                                        </Link>
                                        <Link href="/shop/compare"><span className="lable ml-0">Compare</span></Link>
                                    </div>
                                    <div className="header-action-icon-2">
                                        <Link href="/shop/wishlist">
                                            <img className="svgInject" alt="Nest" src="/assets/imgs/theme/icons/icon-heart.svg" />
                                            <span className="pro-count blue">6</span>
                                        </Link>
                                        <Link href="/shop/wishlist"><span className="lable">Wishlist</span></Link>
                                    </div>
                                    <div className="header-action-icon-2">
                                        <Link className="mini-cart-icon" href="/shop/cart">
                                            <img alt="Nest" src="/assets/imgs/theme/icons/icon-cart.svg" />
                                            <span className="pro-count blue">2</span>
                                        </Link>
                                        <Link href="/shop/cart"><span className="lable">Cart</span></Link>
                                        <div className="cart-dropdown-wrap cart-dropdown-hm2">
                                            <ul>
                                                <li>
                                                    <div className="shopping-cart-img">
                                                        <Link href="/shop/product/1"><img alt="Nest" src="/assets/imgs/shop/thumbnail-3.jpg" /></Link>
                                                    </div>
                                                    <div className="shopping-cart-title">
                                                        <h4><Link href="/shop/product/1">Daisy Casual Bag</Link></h4>
                                                        <h4><span>1 × </span>$800.00</h4>
                                                    </div>
                                                    <div className="shopping-cart-delete">
                                                        <a href="#"><i className="fi-rs-cross-small"></i></a>
                                                    </div>
                                                </li>
                                                <li>
                                                    <div className="shopping-cart-img">
                                                        <Link href="/shop/product/2"><img alt="Nest" src="/assets/imgs/shop/thumbnail-2.jpg" /></Link>
                                                    </div>
                                                    <div className="shopping-cart-title">
                                                        <h4><Link href="/shop/product/2">Corduroy Shirts</Link></h4>
                                                        <h4><span>1 × </span>$3200.00</h4>
                                                    </div>
                                                    <div className="shopping-cart-delete">
                                                        <a href="#"><i className="fi-rs-cross-small"></i></a>
                                                    </div>
                                                </li>
                                            </ul>
                                            <div className="shopping-cart-footer">
                                                <div className="shopping-cart-total">
                                                    <h4>Total <span>$4000.00</span></h4>
                                                </div>
                                                <div className="shopping-cart-button">
                                                    <Link href="/shop/cart" className="outline">View cart</Link>
                                                    <Link href="/shop/checkout">Checkout</Link>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                    <div className="header-action-icon-2">
                                        <Link href="/account">
                                            <img className="svgInject" alt="Nest" src="/assets/imgs/theme/icons/icon-user.svg" />
                                        </Link>
                                        <Link href="/account"><span className="lable ml-0">Account</span></Link>
                                        <div className="cart-dropdown-wrap cart-dropdown-hm2 account-dropdown">
                                            <ul>
                                                <li><Link href="/account"><i className="fi fi-rs-user mr-10"></i>My Account</Link></li>
                                                <li><Link href="/shop/order"><i className="fi fi-rs-location-alt mr-10"></i>Order Tracking</Link></li>
                                                <li><Link href="/shop/wishlist"><i className="fi fi-rs-heart mr-10"></i>My Wishlist</Link></li>
                                                <li><Link href="/account"><i className="fi fi-rs-settings-sliders mr-10"></i>Setting</Link></li>
                                                <li><Link href="/login"><i className="fi fi-rs-sign-out mr-10"></i>Sign out</Link></li>
                                            </ul>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* --- HEADER BOTTOM (Menu Navigation) --- */}
            <div className={`header-bottom header-bottom-bg-color sticky-bar ${isSticky ? 'stick' : ''}`}>
                <div className="container">
                    <div className="header-wrap header-space-between position-relative">
                        <div className="logo logo-width-1 d-block d-lg-none">
                            <Link href="/">
                                <Image src="/assets/imgs/theme/logo.svg" alt="logo" width={150} height={40} />
                            </Link>
                        </div>
                        <div className="header-nav d-none d-lg-flex">
                            
                            {/* --- BROWSE ALL CATEGORIES --- */}
                            <div className="main-categori-wrap d-none d-lg-block">
                                <a 
                                    className={`categories-button-active ${isCategoryOpen ? 'active' : ''}`} 
                                    href="#" 
                                    onClick={(e) => { e.preventDefault(); toggleCategories(); }}
                                >
                                    <span className="fi-rs-apps"></span> <span className="et">Browse</span> All Categories
                                    <i className="fi-rs-angle-down"></i>
                                </a>
                                
                                <div className={`categories-dropdown-wrap categories-dropdown-active-large font-heading ${isCategoryOpen ? 'd-block opacity-100 visible' : ''}`}>
                                    <div className="d-flex categori-dropdown-inner">
                                        <ul>
                                            <li><Link href="/shop/grid-right"> <img src="/assets/imgs/theme/icons/category-1.svg" alt="" />Milks and Dairies</Link></li>
                                            <li><Link href="/shop/grid-right"> <img src="/assets/imgs/theme/icons/category-2.svg" alt="" />Clothing & beauty</Link></li>
                                            <li><Link href="/shop/grid-right"> <img src="/assets/imgs/theme/icons/category-3.svg" alt="" />Pet Foods & Toy</Link></li>
                                            <li><Link href="/shop/grid-right"> <img src="/assets/imgs/theme/icons/category-4.svg" alt="" />Baking material</Link></li>
                                            <li><Link href="/shop/grid-right"> <img src="/assets/imgs/theme/icons/category-5.svg" alt="" />Fresh Fruit</Link></li>
                                        </ul>
                                        <ul className="end">
                                            <li><Link href="/shop/grid-right"> <img src="/assets/imgs/theme/icons/category-6.svg" alt="" />Wines & Drinks</Link></li>
                                            <li><Link href="/shop/grid-right"> <img src="/assets/imgs/theme/icons/category-7.svg" alt="" />Fresh Seafood</Link></li>
                                            <li><Link href="/shop/grid-right"> <img src="/assets/imgs/theme/icons/category-8.svg" alt="" />Fast food</Link></li>
                                            <li><Link href="/shop/grid-right"> <img src="/assets/imgs/theme/icons/category-9.svg" alt="" />Vegetables</Link></li>
                                            <li><Link href="/shop/grid-right"> <img src="/assets/imgs/theme/icons/category-10.svg" alt="" />Bread and Juice</Link></li>
                                        </ul>
                                    </div>
                                    
                                    {isMoreCategoriesOpen && (
                                        <div className="more_slide_open" style={{ display: 'block' }}>
                                            <div className="d-flex categori-dropdown-inner">
                                                <ul>
                                                    <li><Link href="/shop/grid-right"> <img src="/assets/imgs/theme/icons/icon-1.svg" alt="" />Milks and Dairies</Link></li>
                                                    <li><Link href="/shop/grid-right"> <img src="/assets/imgs/theme/icons/icon-2.svg" alt="" />Clothing & beauty</Link></li>
                                                </ul>
                                                <ul className="end">
                                                    <li><Link href="/shop/grid-right"> <img src="/assets/imgs/theme/icons/icon-3.svg" alt="" />Wines & Drinks</Link></li>
                                                    <li><Link href="/shop/grid-right"> <img src="/assets/imgs/theme/icons/icon-4.svg" alt="" />Fresh Seafood</Link></li>
                                                </ul>
                                            </div>
                                        </div>
                                    )}

                                    <div className="more_categories" onClick={toggleMoreCategories}>
                                        <span className="icon"></span> <span className="heading-sm-1">{isMoreCategoriesOpen ? 'Show less...' : 'Show more...'}</span>
                                    </div>
                                </div>
                            </div>
                            
                            {/* --- MENU PRINCIPAL (Blog Retiré) --- */}
                            <div className="main-menu main-menu-padding-1 main-menu-lh-2 d-none d-lg-block font-heading">
                                <nav>
                                    <ul>
                                        <li className="hot-deals">
                                            <img src="/assets/imgs/theme/icons/icon-hot.svg" alt="hot deals" style={{display: "inline-block", verticalAlign: "middle", marginTop: "-5px", marginRight: "5px"}}/>
                                            <Link href="/shop/grid-right">Deals</Link>
                                        </li>
                                        <li>
                                            <Link className="active" href="/">Home <i className="fi-rs-angle-down"></i></Link>
                                            <ul className="sub-menu">
                                                <li><Link href="/">Home 1</Link></li>
                                                <li><Link href="/home-2">Home 2</Link></li>
                                                <li><Link href="/home-3">Home 3</Link></li>
                                                <li><Link href="/home-4">Home 4</Link></li>
                                                <li><Link href="/home-5">Home 5</Link></li>
                                                <li><Link href="/home-6">Home 6</Link></li>
                                            </ul>
                                        </li>
                                        <li>
                                            <Link href="/about">About</Link>
                                        </li>
                                        <li>
                                            <Link href="/shop/grid-right">Shop <i className="fi-rs-angle-down"></i></Link>
                                            <ul className="sub-menu">
                                                <li><Link href="/shop/grid-right">Shop Grid – Right Sidebar</Link></li>
                                                <li><Link href="/shop/grid-left">Shop Grid – Left Sidebar</Link></li>
                                                <li><Link href="/shop/list-right">Shop List – Right Sidebar</Link></li>
                                                <li><Link href="/shop/list-left">Shop List – Left Sidebar</Link></li>
                                                <li><Link href="/shop/fullwidth">Shop - Wide</Link></li>
                                                <li>
                                                    <Link href="#">Single Product <i className="fi-rs-angle-right"></i></Link>
                                                    <ul className="level-menu">
                                                        <li><Link href="/shop/product-right">Product – Right Sidebar</Link></li>
                                                        <li><Link href="/shop/product-left">Product – Left Sidebar</Link></li>
                                                        <li><Link href="/shop/product-full">Product – No sidebar</Link></li>
                                                        <li><Link href="/shop/product-vendor">Product – Vendor Infor</Link></li>
                                                    </ul>
                                                </li>
                                                <li><Link href="/shop/filter">Shop – Filter</Link></li>
                                                <li><Link href="/shop/wishlist">Shop – Wishlist</Link></li>
                                                <li><Link href="/shop/cart">Shop – Cart</Link></li>
                                                <li><Link href="/shop/checkout">Shop – Checkout</Link></li>
                                                <li><Link href="/shop/compare">Shop – Compare</Link></li>
                                                <li>
                                                    <Link href="#">Shop Invoice <i className="fi-rs-angle-right"></i></Link>
                                                    <ul className="level-menu">
                                                        <li><Link href="/shop/invoice-1">Shop Invoice 1</Link></li>
                                                        <li><Link href="/shop/invoice-2">Shop Invoice 2</Link></li>
                                                        <li><Link href="/shop/invoice-3">Shop Invoice 3</Link></li>
                                                        <li><Link href="/shop/invoice-4">Shop Invoice 4</Link></li>
                                                        <li><Link href="/shop/invoice-5">Shop Invoice 5</Link></li>
                                                        <li><Link href="/shop/invoice-6">Shop Invoice 6</Link></li>
                                                    </ul>
                                                </li>
                                            </ul>
                                        </li>
                                        <li>
                                            <Link href="/vendors/grid">Vendors <i className="fi-rs-angle-down"></i></Link>
                                            <ul className="sub-menu">
                                                <li><Link href="/vendors/grid">Vendors Grid</Link></li>
                                                <li><Link href="/vendors/list">Vendors List</Link></li>
                                                <li><Link href="/vendors/details-1">Vendor Details 01</Link></li>
                                                <li><Link href="/vendors/details-2">Vendor Details 02</Link></li>
                                                <li><Link href="/vendors/dashboard">Vendor Dashboard</Link></li>
                                                <li><Link href="/vendors/guide">Vendor Guide</Link></li>
                                            </ul>
                                        </li>
                                        
                                        {/* --- MEGA MENU --- */}
                                        <li className="position-static">
                                            <Link href="#">Mega menu <i className="fi-rs-angle-down"></i></Link>
                                            <ul className="mega-menu">
                                                <li className="sub-mega-menu sub-mega-menu-width-22">
                                                    <a className="menu-title" href="#">Fruit & Vegetables</a>
                                                    <ul>
                                                        <li><Link href="/shop/grid-right">Meat & Poultry</Link></li>
                                                        <li><Link href="/shop/grid-right">Fresh Vegetables</Link></li>
                                                        <li><Link href="/shop/grid-right">Herbs & Seasonings</Link></li>
                                                        <li><Link href="/shop/grid-right">Cuts & Sprouts</Link></li>
                                                        <li><Link href="/shop/grid-right">Exotic Fruits & Veggies</Link></li>
                                                        <li><Link href="/shop/grid-right">Packaged Produce</Link></li>
                                                    </ul>
                                                </li>
                                                <li className="sub-mega-menu sub-mega-menu-width-22">
                                                    <a className="menu-title" href="#">Breakfast & Dairy</a>
                                                    <ul>
                                                        <li><Link href="/shop/grid-right">Milk & Flavoured Milk</Link></li>
                                                        <li><Link href="/shop/grid-right">Butter and Margarine</Link></li>
                                                        <li><Link href="/shop/grid-right">Eggs Substitutes</Link></li>
                                                        <li><Link href="/shop/grid-right">Marmalades</Link></li>
                                                        <li><Link href="/shop/grid-right">Sour Cream</Link></li>
                                                        <li><Link href="/shop/grid-right">Cheese</Link></li>
                                                    </ul>
                                                </li>
                                                <li className="sub-mega-menu sub-mega-menu-width-22">
                                                    <a className="menu-title" href="#">Meat & Seafood</a>
                                                    <ul>
                                                        <li><Link href="/shop/grid-right">Breakfast Sausage</Link></li>
                                                        <li><Link href="/shop/grid-right">Dinner Sausage</Link></li>
                                                        <li><Link href="/shop/grid-right">Chicken</Link></li>
                                                        <li><Link href="/shop/grid-right">Sliced Deli Meat</Link></li>
                                                        <li><Link href="/shop/grid-right">Wild Caught Fillets</Link></li>
                                                        <li><Link href="/shop/grid-right">Crab and Shellfish</Link></li>
                                                    </ul>
                                                </li>
                                                <li className="sub-mega-menu sub-mega-menu-width-34">
                                                    <div className="menu-banner-wrap">
                                                        <Link href="/shop/grid-right">
                                                            <Image src="/assets/imgs/banner/banner-menu.png" alt="Nest" width={250} height={150} style={{width:'100%', height:'auto'}} />
                                                        </Link>
                                                        <div className="menu-banner-content">
                                                            <h4>Hot deals</h4>
                                                            <h3>Don't miss<br />Trending</h3>
                                                            <div className="menu-banner-price">
                                                                <span className="new-price text-success">Save to 50%</span>
                                                            </div>
                                                            <div className="menu-banner-btn">
                                                                <Link href="/shop/grid-right">Shop now</Link>
                                                            </div>
                                                        </div>
                                                        <div className="menu-banner-discount">
                                                            <h3><span>25%</span>off</h3>
                                                        </div>
                                                    </div>
                                                </li>
                                            </ul>
                                        </li>
                                        {/* --- FIN MEGA MENU --- */}

                                        <li>
                                            <Link href="/contact">Contact</Link>
                                        </li>
                                    </ul>
                                </nav>
                            </div>
                        </div>
                        
                        {/* --- ICONS MOBILE --- */}
                        <div className="hotline d-none d-lg-flex">
                            <img src="/assets/imgs/theme/icons/icon-headphone.svg" alt="hotline" />
                            <p>1900 - 888<span>24/7 Support Center</span></p>
                        </div>
                        <div className="header-action-icon-2 d-block d-lg-none">
                            <div className="burger-icon burger-icon-white">
                                <span className="burger-icon-top"></span>
                                <span className="burger-icon-mid"></span>
                                <span className="burger-icon-bottom"></span>
                            </div>
                        </div>
                        <div className="header-action-right d-block d-lg-none">
                            <div className="header-action-2">
                                <div className="header-action-icon-2">
                                    <Link href="/shop/wishlist">
                                        <img alt="Nest" src="/assets/imgs/theme/icons/icon-heart.svg" />
                                        <span className="pro-count white">4</span>
                                    </Link>
                                </div>
                                <div className="header-action-icon-2">
                                    <Link className="mini-cart-icon" href="/shop/cart">
                                        <img alt="Nest" src="/assets/imgs/theme/icons/icon-cart.svg" />
                                        <span className="pro-count white">2</span>
                                    </Link>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </header>
    )
}