'use client';

export default function PurchaseGuideContent() {
    const brandColor = '#721c24';

    return (
        <div className="single-page pr-30 mb-lg-0 mb-sm-5">
            {/* Styles intégrés pour l'alignement du Fil d'Ariane et les couleurs Acropole */}
            <style jsx global>{`
                /* 1. Le conteneur du bandeau gris (Rectangle de fond) */
                .page-header.breadcrumb-wrap {
                    padding: 20px 0 !important;
                    margin-top: 0 !important;
                    background-color: #f7f8f9; 
                    border-bottom: 1px solid #ececec;
                    display: block !important;
                }

                /* 2. Alignement horizontal des éléments sur une seule ligne */
                .breadcrumb {
                    display: flex !important;
                    align-items: center !important;
                    justify-content: flex-start !important;
                    flex-direction: row !important;
                    margin: 0 !important;
                    padding: 0 !important;
                    list-style: none !important;
                    flex-wrap: nowrap !important;
                }

                /* 3. Style des items (Home, Pages, Guide) */
                .breadcrumb-item {
                    display: flex !important;
                    align-items: center !important;
                    font-size: 14px;
                    white-space: nowrap !important;
                }

                /* 4. Le séparateur (le petit symbole entre les mots) */
                .breadcrumb-item + .breadcrumb-item::before {
                    content: "›" !important; 
                    padding: 0 12px !important;
                    color: #adadad !important;
                    font-size: 18px;
                    display: inline-block !important;
                }

                /* 5. Couleurs Bordeaux Acropole */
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

                /* Espace sous le fil d'ariane pour une lecture claire */
                .page-content.pt-50 {
                    padding-top: 40px !important;
                }
            `}</style>

            {/* Contenu du Guide d'Achat */}
            <div className="single-header style-2">
                <h2>Guide d'Achat Acropole</h2>
                <div className="entry-meta meta-1 meta-3 font-xs mt-15 mb-15">
                    <span className="post-by">Par <a href="#" style={{color: brandColor}}>L'équipe Acropole</a></span>
                    <span className="post-on has-dot ml-5">Mise à jour Décembre 2025</span>
                </div>
            </div>
            
            <figure className="border-radius-15 mb-30">
                <img className="border-radius-15" src="/assets/imgs/page/guide-1.png" alt="guide d'achat" style={{width:'100%'}} />
            </figure>
            
            <div className="single-content mb-50">
                <h3>1. Création de Compte</h3>
                <p>Pour commander vos pâtisseries préférées, créez un compte en fournissant :</p>
                <ul className="mb-30" style={{ listStyleType: 'disc', paddingLeft: '20px' }}>
                    <li>Nom complet (obligatoire)</li>
                    <li>Numéro de téléphone WhatsApp (pour le suivi de livraison)</li>
                    <li>Adresse de livraison exacte (Quartier à Yaoundé/Douala)</li>
                    <li>Adresse E-mail (pour vos reçus)</li>
                </ul>
                
                <h3>2. Sélection des Produits</h3>
                <p>Parcourez nos catégories : Boulangerie, Gâteaux Frais, Viennoiseries ou Restauration. Ajoutez vos articles au panier en précisant les quantités.</p>
                
                <h3>3. Confirmation de Commande</h3>
                <p>Vérifiez votre panier. Pour les gâteaux de cérémonie, assurez-vous d'avoir précisé le message à inscrire sur le gâteau dans les notes de commande.</p>
                
                <h3>4. Paiement Sécurisé</h3>
                <p>Nous acceptons les modes de paiement locaux les plus courants au Cameroun :</p>
                <ul className="mb-30" style={{ listStyleType: 'disc', paddingLeft: '20px' }}>
                    <li>Orange Money</li>
                    <li>MTN MoMo</li>
                    <li>Paiement à la livraison (selon zone)</li>
                    <li>Cartes Bancaires (Visa / Mastercard)</li>
                </ul>
                
                <h3 className="mt-30">5. Livraison et Récupération</h3>
                <ul style={{ listStyleType: 'disc', paddingLeft: '20px' }}>
                    <li>Suivi de commande en temps réel</li>
                    <li>Livraison Express à domicile ou au bureau</li>
                    <li>Option "Click & Collect" pour récupérer en boutique</li>
                    <li>Service client disponible 7j/7</li>
                </ul>
            </div>
        </div>
    );
}