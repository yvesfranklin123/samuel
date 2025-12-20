'use client';

import Image from 'next/image';
import Link from 'next/link';

// Style global pour la couleur demandée
const brandColor = '#721c24';

export default function Footer() {
    return (
        <footer className="main">
            {/* --- STYLES CSS FORCÉS POUR LE FOOTER --- */}
            <style jsx global>{`
                /* Force la couleur des liens au survol dans le footer */
                .footer-list li a:hover {
                    color: ${brandColor} !important;
                    padding-left: 5px; 
                    transition: all 0.3s ease;
                }
                
                /* Force la couleur des titres */
                .widget-title {
                    color: ${brandColor} !important;
                }
                
                /* Force la couleur des icônes sociales au survol */
                .mobile-social-icon a:hover {
                    background-color: ${brandColor} !important;
                    opacity: 0.8;
                    transform: translateY(-2px);
                }
                
                /* Force la couleur des textes de marque */
                .text-brand, strong.text-brand {
                    color: ${brandColor} !important;
                }

                /* Force la couleur des numéros de téléphone et emails au survol */
                .contact-infor span:hover {
                    color: ${brandColor} !important;
                }
            `}</style>

            {/* --- SECTION PRINCIPALE DU FOOTER --- */}
            <section className="section-padding footer-mid">
                <div className="container pt-15 pb-20">
                    <div className="row">
                        
                        {/* COLONNE 1 : Logo & Contact */}
                        <div className="col" data-aos="fade-up" data-aos-delay="0">
                            <div className="widget-about font-md mb-md-3 mb-lg-3 mb-xl-0">
                                <div className="logo mb-30">
                                    <Link href="/" className="mb-15">
                                        <Image src="/assets/imgs/theme/logo.svg" alt="Acropole Boulangerie" width={180} height={50} />
                                    </Link>
                                    <p className="font-lg text-heading">La meilleure boulangerie d'Afrique Centrale</p>
                                </div>
                                <ul className="contact-infor">
                                    {/* Utilisation de <img> simple pour les icônes SVG pour éviter les erreurs Next.js */}
                                    <li><img src="/assets/imgs/theme/icons/icon-location.svg" alt="" /><strong>Adresse: </strong> <span>Yaoundé, Cameroun</span></li>
                                    <li><img src="/assets/imgs/theme/icons/icon-contact.svg" alt="" /><strong>Téléphone:</strong><span style={{ color: brandColor }}>(+237) 657 24 23 03</span></li>
                                    <li><img src="/assets/imgs/theme/icons/icon-email-2.svg" alt="" /><strong>Email:</strong><span style={{ color: brandColor }}>blazz4858@gmail.com</span></li>
                                    <li><img src="/assets/imgs/theme/icons/icon-clock.svg" alt="" /><strong>Horaires:</strong><span>07:00 - 22:00, 7j/7</span></li>
                                </ul>
                            </div>
                        </div>

                        {/* COLONNE 2 : Entreprise */}
                        <div className="footer-link-widget col" data-aos="fade-up" data-aos-delay="200">
                            <h4 className="widget-title">Entreprise</h4>
                            <ul className="footer-list mb-sm-5 mb-md-0">
                                <li><Link href="/about">À Propos</Link></li>
                                <li><Link href="/delivery">Livraison</Link></li>
                                <li><Link href="/privacy-policy">Confidentialité</Link></li>
                                <li><Link href="/terms">Conditions Générales</Link></li>
                                <li><Link href="/contact">Nous Contacter</Link></li>
                                <li><Link href="/support">Support Client</Link></li>
                                <li><Link href="/careers">Carrières</Link></li>
                            </ul>
                        </div>

                        {/* COLONNE 3 : Compte */}
                        <div className="footer-link-widget col" data-aos="fade-up" data-aos-delay="400">
                            <h4 className="widget-title">Compte</h4>
                            <ul className="footer-list mb-sm-5 mb-md-0">
                                <li><Link href="/account">Se Connecter</Link></li>
                                <li><Link href="/shop/cart">Voir Panier</Link></li>
                                <li><Link href="/shop/wishlist">Ma Liste de Souhaits</Link></li>
                                <li><Link href="/shop/order">Suivi de Commande</Link></li>
                                <li><Link href="/faq">Aide / FAQ</Link></li>
                                <li><Link href="/shop/shipping">Détails Livraison</Link></li>
                            </ul>
                        </div>

                        {/* COLONNE 4 : Partenaires */}

                        {/* COLONNE 5 : Populaire */}
                        <div className="footer-link-widget col" data-aos="fade-up" data-aos-delay="800">
                            <h4 className="widget-title">Catégories</h4>
                            <ul className="footer-list mb-sm-5 mb-md-0">
                                <li><Link href="/shop">ALIMENTATION</Link></li>
                                <li><Link href="/shop">GÂTEAU FRAIS</Link></li>
                                <li><Link href="/shop">GÂTEAU SEC</Link></li>
                                <li><Link href="/shop">RESTAURATION</Link></li>
                                <li><Link href="/shop">VENTE EN GROS</Link></li>
                            </ul>
                        </div>

                        {/* COLONNE 6 : Install App */}
                        <div className="footer-link-widget widget-install-app col" data-aos="fade-up" data-aos-delay="1000">
                            <h4 className="widget-title">Commander sur Mobile</h4>
                            <p>Bientôt disponible sur App Store & Google Play</p>
                            <div className="download-app">
                                <a href="#" className="hover-up mb-sm-2 mb-lg-0"><img className="active" src="/assets/imgs/theme/app-store.jpg" alt="" /></a>
                                <a href="#" className="hover-up mb-sm-2"><img src="/assets/imgs/theme/google-play.jpg" alt="" /></a>
                            </div>
                            <p className="mb-20">Paiement Sécurisé</p>
                            <img className="" src="/assets/imgs/theme/payment-method.png" alt="" />
                        </div>
                    </div>
                </div>
            </section>

            {/* --- BAS DE PAGE (Copyright & Social) --- */}
            <div className="container pb-30" data-aos="fade-up" data-aos-delay="200">
                <div className="row align-items-center">
                    <div className="col-12 mb-30">
                        <div className="footer-bottom"></div>
                    </div>
                    
                    {/* Copyright */}
                    <div className="col-xl-4 col-lg-6 col-md-6">
                        <p className="font-sm mb-0">
                            &copy; 2025, <strong style={{ color: brandColor }}>Acropole</strong> - Boulangerie Pâtisserie <br />Tous droits réservés
                        </p>
                    </div>
                    
                    {/* Hotline */}
                    <div className="col-xl-4 col-lg-6 text-center d-none d-xl-block">
                        <div className="hotline d-lg-inline-flex mr-30">
                            <img src="/assets/imgs/theme/icons/phone-call.svg" alt="hotline" />
                            <p style={{ color: brandColor }}>(+237) 657 24 23 03<span>Service Client 8h-22h</span></p>
                        </div>
                    </div>
                    
                    {/* Social Icons */}
                    <div className="col-xl-4 col-lg-6 col-md-6 text-end d-none d-md-block">
                        <div className="mobile-social-icon">
                            <h6>Suivez-nous</h6>
                            <a href="https://www.facebook.com/p/A-C-R-O-P-O-L-E-Cameroun-100092258130652/" style={{ backgroundColor: brandColor }}><img src="/assets/imgs/theme/icons/icon-facebook-white.svg" alt="" /></a>
                            <a href="#" style={{ backgroundColor: brandColor }}><img src="/assets/imgs/theme/icons/icon-twitter-white.svg" alt="" /></a>
                            <a href="https://www.instagram.com/acropole_cameroun/" style={{ backgroundColor: brandColor }}><img src="/assets/imgs/theme/icons/icon-instagram-white.svg" alt="" /></a>
                            <a href="#" style={{ backgroundColor: brandColor }}><img src="/assets/imgs/theme/icons/icon-youtube-white.svg" alt="" /></a>
                        </div>
                    </div>
                </div>
            </div>
        </footer>
    );
}