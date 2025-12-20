'use client';

export default function PrivacyContent() {
    const brandColor = '#721c24';

    return (
        <div className="single-content mb-50">
            {/* CORRECTIF D'ALIGNEMENT BREADCRUMB */}
            <style jsx global>{`
                .page-header.breadcrumb-wrap {
                    padding: 25px 0 !important;
                    margin-top: 0 !important;
                    background-color: #f7f8f9;
                    border-bottom: 1px solid #ececec;
                }
                .breadcrumb {
                    display: flex !important;
                    align-items: center !important;
                    margin: 0 !important;
                    padding: 0 !important;
                    list-style: none !important;
                }
                .breadcrumb-item + .breadcrumb-item::before {
                    content: "›" !important;
                    padding: 0 15px !important;
                    color: #adadad !important;
                }
                .breadcrumb-item.active { color: ${brandColor} !important; font-weight: 700; }
            `}</style>

            <h4>Politique de Confidentialité d'Acropole</h4>
            <ol start={1}>
                <li>Bienvenue. Nous sommes la **Boulangerie Pâtisserie Acropole**, située à Yaoundé, Cameroun. Cette politique définit la manière dont nous traitons vos informations personnelles si vous êtes un utilisateur ou un visiteur de nos sites et services de commande en ligne.</li>
                <li>Lorsque nous disons « nous » ou « Acropole », c'est parce que nous sommes les propriétaires et exploitants de cette plateforme.</li>
                <li>Par « politique », nous entendons cette politique de confidentialité. Par « conditions d'utilisation », nous entendons les règles d'utilisation de nos services.</li>
            </ol>
            
            <h4>Type d'informations personnelles collectées</h4>
            <ol start={4}>
                <li>Nous collectons certaines informations personnelles sur les visiteurs et les utilisateurs de notre site.</li>
                <li>Les types d'informations les plus courants que nous collectons incluent : noms d'utilisateur, adresses e-mail, numéros de téléphone (WhatsApp), adresses IP, détails de paiement, détails des transactions de commande, réponses aux enquêtes de satisfaction, et données analytiques. Nous collectons également des informations via les formulaires de candidature (CV) pour nos besoins en recrutement.</li>
            </ol>

            <h4>Comment nous collectons vos informations</h4>
            <ol start={6}>
                <li>Nous collectons vos informations directement lorsque vous nous les fournissez, automatiquement lors de votre navigation sur le site, ou via des services tiers associés (comme les paiements mobiles Orange ou MTN Money).</li>
                <li>Cela inclut l'inscription en tant que membre, l'achat de produits (pains, gâteaux), l'abonnement à nos actualités, ou l'envoi d'une demande via nos services de contact.</li>
            </ol>

            <h4>Sécurité de vos informations</h4>
            <ol start={8}>
                <li>Vos données sont stockées sur des serveurs sécurisés gérés par nos prestataires. Les informations sont protégées par des contrôles d'accès stricts et un cryptage des données là où cela est approprié pour garantir la sécurité de vos commandes au Cameroun.</li>
            </ol>
        </div>
    );
}