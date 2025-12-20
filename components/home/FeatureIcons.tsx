'use client';

export default function FeatureIcons() {
    
    const features = [
        { icon: "icon-1.svg", title: "Meilleurs Prix", text: "Qualité Supérieure" },
        { icon: "icon-2.svg", title: "Livraison Rapide", text: "À domicile & bureau" },
        { icon: "icon-3.svg", title: "Produits Frais", text: "Pains chauds quotidiens" },
        { icon: "icon-4.svg", title: "Large Gamme", text: "Pâtisserie & Traiteur" },
        { icon: "icon-5.svg", title: "Service Client", text: "Satisfaction garantie" },
    ];

    const brandColor = '#721c24';
    const darkerBgColor = '#f5c6cb'; // Fond un peu plus foncé

    return (
        <section className="featured section-padding">
            <style jsx>{`
                .feature-card-acropole {
                    background-color: ${darkerBgColor};
                    border: 1px solid ${brandColor};
                    border-radius: 10px;
                    padding: 20px;
                    box-shadow: 0 4px 6px rgba(0,0,0,0.05);
                    /* Pas de transition ni d'effet hover */
                }
                
                .text-acropole {
                    color: ${brandColor};
                    font-weight: 600;
                }
                
                .icon-box-title {
                    font-weight: 800;
                    color: ${brandColor} !important; /* Force la couleur du titre */
                }
            `}</style>

            <div className="container">
                <div className="row">
                    {features.map((f, i) => (
                        <div className="col-lg-1-5 col-md-4 col-12 col-sm-6 mb-md-4 mb-xl-0" key={i}>
                            <div 
                                className="banner-left-icon d-flex align-items-center feature-card-acropole" 
                                data-aos="fade-up" 
                                data-aos-delay={i * 200}
                            >
                                <div className="banner-icon">
                                    <img src={`/assets/imgs/theme/icons/${f.icon}`} alt={f.title} />
                                </div>
                                <div className="banner-text">
                                    <h3 className="icon-box-title text-acropole">{f.title}</h3>
                                    <p className="text-acropole">{f.text}</p>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}