'use client';

export default function ContactIntro() {
    const brandColor = '#721c24';

    return (
        <>
            {/* CORRECTIF D'ALIGNEMENT ET D'ESPACEMENT */}
            <style jsx global>{`
                /* 1. Le conteneur du bandeau (le rectangle gris) */
                .page-header.breadcrumb-wrap {
                    padding: 25px 0 !important; /* Ajoute de l'espace en haut et en bas du texte */
                    margin-top: 0 !important;    /* Remet à zéro pour éviter que ce soit coupé sous le header */
                    background-color: #f7f8f9;
                    border-bottom: 1px solid #ececec;
                    width: 100%;
                }

                /* 2. Aligner les éléments sur une ligne propre */
                .breadcrumb {
                    display: flex !important;
                    align-items: center !important;
                    justify-content: flex-start !important;
                    margin: 0 !important;
                    padding: 0 !important;
                    list-style: none !important;
                    flex-wrap: nowrap !important; /* Empêche de passer à la ligne */
                }

                /* 3. Espacement entre les mots (Home, Pages, Contact) */
                .breadcrumb-item {
                    display: flex !important;
                    align-items: center !important;
                    font-size: 14px;
                    color: #253D4E;
                }

                /* Séparateur (le petit symbole) */
                .breadcrumb-item + .breadcrumb-item::before {
                    content: "›" !important; 
                    padding: 0 15px !important; /* Espace horizontal autour du séparateur */
                    color: #adadad !important;
                    font-size: 18px;
                }

                /* 4. Couleurs et liens */
                .breadcrumb a {
                    color: #253D4E !important;
                    text-decoration: none !important;
                    font-weight: 600;
                }

                .breadcrumb a:hover {
                    color: ${brandColor} !important;
                }

                .breadcrumb-item.active {
                    color: ${brandColor} !important;
                    font-weight: 700;
                }

                /* Espace entre ce bandeau et le contenu suivant (Introduction) */
                .page-content.pt-50 {
                    padding-top: 50px !important;
                }
            `}</style>

            <section className="row align-items-end mb-50">
                <div className="col-lg-4 mb-lg-0 mb-md-5 mb-sm-5">
                    <h4 className="mb-20" style={{ color: brandColor }}>Besoin d'aide ?</h4>
                    <h1 className="mb-30">Dites-nous comment nous pouvons vous aider</h1>
                    <p className="mb-20">À la Boulangerie Acropole, nous sommes à l'écoute de nos clients. Que ce soit pour une commande spéciale ou une suggestion, n'hésitez pas à nous contacter.</p>
                    <p>Nos équipes basées à Yaoundé vous répondent dans les plus brefs délais pour garantir votre satisfaction gourmande.</p>
                </div>
                <div className="col-lg-8">
                    <div className="row">
                        <div className="col-lg-6 mb-4">
                            <h5 className="mb-20">01. Retours d'expérience</h5>
                            <p>Partagez votre avis sur la qualité de nos pains et pâtisseries. Vos retours nous aident à nous améliorer chaque jour.</p>
                        </div>
                        <div className="col-lg-6 mb-4">
                            <h5 className="mb-20">02. Service Traiteur</h5>
                            <p>Besoin de gâteaux personnalisés ou de viennoiseries pour un événement professionnel ou familial au Cameroun ? Contactez nos experts.</p>
                        </div>
                        <div className="col-lg-6 mb-lg-0 mb-4">
                            <h5 className="mb-20" style={{ color: brandColor }}>03. Commandes en Gros</h5>
                            <p>Pour les boutiques, restaurants ou revendeurs souhaitant commander nos produits en grandes quantités.</p>
                        </div>
                        <div className="col-lg-6">
                            <h5 className="mb-20">04. Questions Générales</h5>
                            <p>Pour toute autre question concernant nos horaires, nos points de vente ou nos ingrédients.</p>
                        </div>
                    </div>
                </div>
            </section>
        </>
    );
}