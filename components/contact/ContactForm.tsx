'use client';
import { IoLogoWhatsapp, IoCallOutline, IoTimeOutline, IoLocationOutline } from "react-icons/io5";

export default function ContactForm() {
    const brandColor = '#721c24';

    return (
        <div className="row align-items-center">
            <style jsx>{`
                .contact-card {
                    padding: 30px;
                    border-radius: 15px;
                    background: #f7f8f9;
                    border: 1px solid #ececec;
                    transition: all 0.3s ease;
                    height: 100%;
                }
                .contact-card:hover {
                    transform: translateY(-5px);
                    border-color: ${brandColor};
                    box-shadow: 0 10px 20px rgba(0,0,0,0.05);
                }
                .icon-box {
                    width: 60px;
                    height: 60px;
                    background: ${brandColor};
                    color: white;
                    border-radius: 50%;
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    font-size: 30px;
                    margin-bottom: 20px;
                }
                .btn-contact {
                    display: inline-block;
                    padding: 12px 25px;
                    background-color: ${brandColor};
                    color: white !important;
                    border-radius: 10px;
                    font-weight: 700;
                    margin-top: 15px;
                    transition: 0.3s;
                }
                .btn-contact:hover {
                    background-color: #5a161d;
                }
            `}</style>

            <div className="col-xl-8">
                <div className="contact-from-area padding-20-row-col">
                    <h5 className="mb-10" style={{ color: brandColor }}>Contact Rapide</h5>
                    <h2 className="mb-30">Passez votre commande directement</h2>
                    
                    <div className="row">
                        {/* Option WhatsApp */}
                        <div className="col-md-6 mb-30">
                            <div className="contact-card">
                                <div className="icon-box">
                                    <IoLogoWhatsapp />
                                </div>
                                <h4>Commander par WhatsApp</h4>
                                <p className="text-muted">Le moyen le plus simple pour nous envoyer vos modèles de gâteaux ou demander un devis.</p>
                                <a href="https://wa.me/237657242303" target="_blank" className="btn-contact">Discuter sur WhatsApp</a>
                            </div>
                        </div>

                        {/* Option Appel */}
                        <div className="col-md-6 mb-30">
                            <div className="contact-card">
                                <div className="icon-box">
                                    <IoCallOutline />
                                </div>
                                <h4>Nous Appeler</h4>
                                <p className="text-muted">Pour une livraison urgente ou réserver du pain chaud à l'avance.</p>
                                <a href="tel:+237657242303" className="btn-contact">Appeler le service client</a>
                            </div>
                        </div>

                        {/* Horaires */}
                        <div className="col-md-12">
                            <div className="contact-card" style={{ background: '#fff', borderLeft: `5px solid ${brandColor}` }}>
                                <div className="d-flex align-items-center">
                                    <IoTimeOutline style={{ fontSize: '40px', color: brandColor, marginRight: '20px' }} />
                                    <div>
                                        <h4 className="mb-0">Horaires d'ouverture</h4>
                                        <p className="mb-0 text-muted">Ouvert 7j/7 : <strong>06h30 - 22h00</strong></p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
            
            <div className="col-lg-4 pl-50 d-lg-block d-none">
                <div style={{ position: 'relative' }}>
                    <img className="border-radius-15 mt-50" src="/assets/imgs/page/about-1.png" alt="Acropole" />
                    <div style={{
                        position: 'absolute',
                        bottom: '20px',
                        left: '-20px',
                        backgroundColor: '#fff',
                        padding: '20px',
                        borderRadius: '15px',
                        boxShadow: '0 10px 30px rgba(0,0,0,0.1)',
                        width: '200px'
                    }}>
                        <p style={{ color: brandColor, fontWeight: 'bold', marginBottom: '5px' }}>Acropole Yaoundé</p>
                        <p className="font-xs text-muted">Votre artisan boulanger au cœur de la ville.</p>
                    </div>
                </div>
            </div>
        </div>
    );
}