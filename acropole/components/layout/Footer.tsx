import Image from 'next/image';
import Link from 'next/link';

export default function Footer() {
    return (
        <footer className="main">
            {/* --- TOP NEWSLETTER --- */}
            {/* Si vous avez déjà un composant Newsletter.tsx dans home, cette partie est optionnelle ici */}
            
            <section className="section-padding footer-mid">
                <div className="container pt-15 pb-20">
                    <div className="row">
                        
                        {/* COLONNE 1 : Logo & Contact (Délai 0ms) */}
                        <div className="col" data-aos="fade-up" data-aos-delay="0">
                            <div className="widget-about font-md mb-md-3 mb-lg-3 mb-xl-0">
                                <div className="logo mb-30">
                                    <Link href="/" className="mb-15">
                                        <Image src="/assets/imgs/theme/logo.svg" alt="logo" width={180} height={50} />
                                    </Link>
                                    <p className="font-lg text-heading">Awesome grocery store website template</p>
                                </div>
                                <ul className="contact-infor">
                                    <li><img src="/assets/imgs/theme/icons/icon-location.svg" alt="" /><strong>Address: </strong> <span>5171 W Campbell Ave, Utah 53127, United States</span></li>
                                    <li><img src="/assets/imgs/theme/icons/icon-contact.svg" alt="" /><strong>Call Us:</strong><span>(+91) - 540-025-124553</span></li>
                                    <li><img src="/assets/imgs/theme/icons/icon-email-2.svg" alt="" /><strong>Email:</strong><span>sale@Nest.com</span></li>
                                    <li><img src="/assets/imgs/theme/icons/icon-clock.svg" alt="" /><strong>Hours:</strong><span>10:00 - 18:00, Mon - Sat</span></li>
                                </ul>
                            </div>
                        </div>

                        {/* COLONNE 2 : Company (Délai 200ms) */}
                        <div className="footer-link-widget col" data-aos="fade-up" data-aos-delay="200">
                            <h4 className="widget-title">Company</h4>
                            <ul className="footer-list mb-sm-5 mb-md-0">
                                <li><Link href="/about">About Us</Link></li>
                                <li><Link href="/delivery">Delivery Information</Link></li>
                                <li><Link href="/privacy-policy">Privacy Policy</Link></li>
                                <li><Link href="/terms">Terms & Conditions</Link></li>
                                <li><Link href="/contact">Contact Us</Link></li>
                                <li><Link href="/support">Support Center</Link></li>
                                <li><Link href="/careers">Careers</Link></li>
                            </ul>
                        </div>

                        {/* COLONNE 3 : Account (Délai 400ms) */}
                        <div className="footer-link-widget col" data-aos="fade-up" data-aos-delay="400">
                            <h4 className="widget-title">Account</h4>
                            <ul className="footer-list mb-sm-5 mb-md-0">
                                <li><Link href="/account">Sign In</Link></li>
                                <li><Link href="/shop/cart">View Cart</Link></li>
                                <li><Link href="/shop/wishlist">My Wishlist</Link></li>
                                <li><Link href="/shop/order">Track My Order</Link></li>
                                <li><Link href="/faq">Help Ticket</Link></li>
                                <li><Link href="/shop/shipping">Shipping Details</Link></li>
                                <li><Link href="/shop/compare">Compare products</Link></li>
                            </ul>
                        </div>

                        {/* COLONNE 4 : Corporate (Délai 600ms) */}
                        <div className="footer-link-widget col" data-aos="fade-up" data-aos-delay="600">
                            <h4 className="widget-title">Corporate</h4>
                            <ul className="footer-list mb-sm-5 mb-md-0">
                                <li><Link href="/vendors">Become a Vendor</Link></li>
                                <li><Link href="/affiliate">Affiliate Program</Link></li>
                                <li><Link href="/farm-business">Farm Business</Link></li>
                                <li><Link href="/careers">Farm Careers</Link></li>
                                <li><Link href="/suppliers">Our Suppliers</Link></li>
                                <li><Link href="/accessibility">Accessibility</Link></li>
                                <li><Link href="/promotions">Promotions</Link></li>
                            </ul>
                        </div>

                        {/* COLONNE 5 : Popular (Délai 800ms) */}
                        <div className="footer-link-widget col" data-aos="fade-up" data-aos-delay="800">
                            <h4 className="widget-title">Popular</h4>
                            <ul className="footer-list mb-sm-5 mb-md-0">
                                <li><Link href="/shop">Milk & Flavoured Milk</Link></li>
                                <li><Link href="/shop">Butter and Margarine</Link></li>
                                <li><Link href="/shop">Eggs Substitutes</Link></li>
                                <li><Link href="/shop">Marmalades</Link></li>
                                <li><Link href="/shop">Sour Cream and Dips</Link></li>
                                <li><Link href="/shop">Tea & Kombucha</Link></li>
                                <li><Link href="/shop">Cheese</Link></li>
                            </ul>
                        </div>

                        {/* COLONNE 6 : Install App (Délai 1000ms) */}
                        <div className="footer-link-widget widget-install-app col" data-aos="fade-up" data-aos-delay="1000">
                            <h4 className="widget-title">Install App</h4>
                            <p>From App Store or Google Play</p>
                            <div className="download-app">
                                <a href="#" className="hover-up mb-sm-2 mb-lg-0"><img className="active" src="/assets/imgs/theme/app-store.jpg" alt="" /></a>
                                <a href="#" className="hover-up mb-sm-2"><img src="/assets/imgs/theme/google-play.jpg" alt="" /></a>
                            </div>
                            <p className="mb-20">Secured Payment Gateways</p>
                            <img className="" src="/assets/imgs/theme/payment-method.png" alt="" />
                        </div>
                    </div>
                </div>
            </section>

            <div className="container pb-30" data-aos="fade-up" data-aos-delay="200">
                <div className="row align-items-center">
                    <div className="col-12 mb-30">
                        <div className="footer-bottom"></div>
                    </div>
                    <div className="col-xl-4 col-lg-6 col-md-6">
                        <p className="font-sm mb-0">&copy; 2025, <strong className="text-brand">Nest</strong> - HTML Ecommerce Template <br />All rights reserved</p>
                    </div>
                    <div className="col-xl-4 col-lg-6 text-center d-none d-xl-block">
                        <div className="hotline d-lg-inline-flex mr-30">
                            <img src="/assets/imgs/theme/icons/phone-call.svg" alt="hotline" />
                            <p>1900 - 6666<span>Working 8:00 - 22:00</span></p>
                        </div>
                        <div className="hotline d-lg-inline-flex">
                            <img src="/assets/imgs/theme/icons/phone-call.svg" alt="hotline" />
                            <p>1900 - 8888<span>24/7 Support Center</span></p>
                        </div>
                    </div>
                    <div className="col-xl-4 col-lg-6 col-md-6 text-end d-none d-md-block">
                        <div className="mobile-social-icon">
                            <h6>Follow Us</h6>
                            <a href="#"><img src="/assets/imgs/theme/icons/icon-facebook-white.svg" alt="" /></a>
                            <a href="#"><img src="/assets/imgs/theme/icons/icon-twitter-white.svg" alt="" /></a>
                            <a href="#"><img src="/assets/imgs/theme/icons/icon-instagram-white.svg" alt="" /></a>
                            <a href="#"><img src="/assets/imgs/theme/icons/icon-pinterest-white.svg" alt="" /></a>
                            <a href="#"><img src="/assets/imgs/theme/icons/icon-youtube-white.svg" alt="" /></a>
                        </div>
                        <p className="font-sm">Up to 15% discount on your first subscribe</p>
                    </div>
                </div>
            </div>
        </footer>
    );
}