'use client';

import Link from "next/link";

export default function AboutTeam() {
    const brandColor = '#721c24';

    return (
        <section className="mb-50">
            {/* Styles forcés pour remplacer le vert par le bordeaux */}
            <style jsx global>{`
                .text-brand-custom {
                    color: ${brandColor} !important;
                }
                .btn-custom-bordeaux {
                    background-color: ${brandColor} !important;
                    border-color: ${brandColor} !important;
                    color: #fff !important;
                }
                .btn-custom-bordeaux:hover {
                    background-color: #5a161d !important; /* Un peu plus sombre au survol */
                    border-color: #5a161d !important;
                }
                .team-card:hover {
                    border-color: ${brandColor} !important;
                }
                .social-network a:hover img {
                    filter: brightness(0) saturate(100%) invert(15%) sepia(50%) saturate(3000%) hue-rotate(335deg) brightness(85%) contrast(95%);
                    /* Ce filtre transforme l'icône en bordeaux au survol */
                }
            `}</style>

            <div className="row">
                <div className="col-xl-10 col-lg-12 m-auto">
                    <h2 className="title style-3 mb-40 text-center">Notre Équipe</h2>
                    <div className="row">
                        <div className="col-lg-4 mb-lg-0 mb-md-5 mb-sm-5">
                            <h6 className="mb-5 text-brand-custom">Le Coeur d'Acropole</h6>
                            <h1 className="mb-30">Des experts passionnés à votre service</h1>
                            <p className="mb-30">Nos boulangers et pâtissiers sont formés aux meilleures techniques pour garantir la constance du goût Acropole que vous aimez tant.</p>
                            <p className="mb-30">Chaque membre de l'équipe partage les valeurs d'intégrité, de propreté et d'accueil chaleureux.</p>
                            <Link href="/contact" className="btn btn-custom-bordeaux">Nous rejoindre</Link>
                        </div>
                        <div className="col-lg-8">
                            <div className="row">
                                <div className="col-lg-6 col-md-6">
                                    <div className="team-card">
                                        <img src="/assets/imgs/page/about-6.png" alt="Directeur Acropole" />
                                        <div className="content text-center">
                                            <h4 className="mb-5">Direction Générale</h4>
                                            <span>Vision & Stratégie</span>
                                            <div className="social-network mt-20">
                                                <a href="#"><img src="/assets/imgs/theme/icons/icon-facebook-brand.svg" alt="" /></a>
                                                <a href="#"><img src="/assets/imgs/theme/icons/icon-instagram-brand.svg" alt="" /></a>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                                <div className="col-lg-6 col-md-6">
                                    <div className="team-card">
                                        <img src="/assets/imgs/page/about-8.png" alt="Chef Pâtissier" />
                                        <div className="content text-center">
                                            <h4 className="mb-5">Chef Pâtissier</h4>
                                            <span>Expertise & Créativité</span>
                                            <div className="social-network mt-20">
                                                <a href="#"><img src="/assets/imgs/theme/icons/icon-facebook-brand.svg" alt="" /></a>
                                                <a href="#"><img src="/assets/imgs/theme/icons/icon-instagram-brand.svg" alt="" /></a>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}