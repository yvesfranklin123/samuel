'use client';

import Link from "next/link"; 

export default function Newsletter() {
    
    // La couleur de votre marque
    const brandColor = '#721c24';

    return (
        <section 
            className="newsletter mb-15" 
            data-aos="fade-up" 
            data-aos-delay="200"
        >
            {/* STYLES CSS FORCÉS (Version "Nucléaire" pour supprimer le vert) */}
            <style jsx global>{`
                /* 1. FOND DE LA NEWSLETTER */
                .bg-acropole {
                    background-color: ${brandColor} !important;
                    background-image: none !important; /* Supprime le dégradé vert du thème */
                    border: none !important;
                }

                /* 2. LE BOUTON (On cible 'a.btn' pour être plus fort que le thème) */
                a.btn-acropole-big {
                    background-color: ${brandColor} !important; /* FOND ROUGE */
                    color: #ffffff !important; /* TEXTE BLANC */
                    border: 2px solid #ffffff !important; /* BORDURE BLANCHE (pour le contraste) */
                    background-image: none !important; /* TUE LE VERT (Gradients) */
                    
                    /* Style du texte */
                    font-weight: 700 !important;
                    font-size: 16px !important;
                    padding: 15px 30px !important;
                    border-radius: 50px !important;
                    display: inline-flex !important;
                    align-items: center !important;
                    box-shadow: 0 5px 15px rgba(0,0,0,0.2) !important;
                }

                /* 3. LE BOUTON AU SURVOL (HOVER) */
                a.btn-acropole-big:hover {
                    background-color: #ffffff !important; /* DEVIENT BLANC */
                    color: ${brandColor} !important; /* TEXTE DEVIENT ROUGE */
                    border-color: #ffffff !important;
                    transform: translateY(-3px) !important;
                    box-shadow: 0 10px 20px rgba(0,0,0,0.3) !important;
                }

                /* 4. TEXTE DE MARQUE */
                .text-acropole {
                    color: #ffffff !important;
                    font-weight: bold;
                    font-size: 1.2em;
                }
            `}</style>

            <div className="container">
                <div className="row">
                    <div className="col-lg-12">
                        
                        {/* Conteneur principal Rouge */}
                        <div className="position-relative newsletter-inner bg-acropole">
                            
                            <div className="newsletter-content">
                                <h2 className="mb-20" style={{ color: '#fff' }}>
                                    Pains chauds & pâtisseries <br />
                                    livrés chez vous
                                </h2>
                                
                                <p className="mb-45" style={{ color: '#fff', opacity: 0.9 }}>
                                    Découvrez la qualité exceptionnelle de la boulangerie{' '}
                                    <span className="text-acropole">
                                        Acropole
                                    </span>
                                </p>
                                
                                {/* LE BOUTON ROUGE BORDEAUX */}
                                <Link href="/shop/grid-right" className="btn btn-acropole-big">
                                    Commander Maintenant <i className="fi-rs-arrow-right ml-10"></i>
                                </Link>
                            </div>

                            {/* Image décorative */}
                            <img src="/assets/imgs/banner/banner-9.png" alt="boulangerie" />
                            
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}