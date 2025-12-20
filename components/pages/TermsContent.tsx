'use client';

export default function TermsBreadcrumbAlign() {
    const brandColor = '#721c24';

    return (
        <style jsx global>{`
            /* 1. Le conteneur du bandeau gris */
            .page-header.breadcrumb-wrap {
                padding: 20px 0 !important; /* Ajoute de l'espace en haut et en bas */
                background-color: #f7f8f9; 
                border-bottom: 1px solid #ececec;
                margin-top: 0 !important; /* Évite que ce soit caché sous le header */
            }

            /* 2. Alignement horizontal parfait */
            .breadcrumb {
                display: flex !important;
                align-items: center !important;
                justify-content: flex-start !important;
                margin: 0 !important;
                padding: 0 !important;
                list-style: none !important;
                flex-wrap: nowrap !important;
            }

            /* 3. Style des éléments (Home, Pages, Terms) */
            .breadcrumb-item {
                display: flex !important;
                align-items: center !important;
                font-size: 14px;
                white-space: nowrap !important;
            }

            /* Séparateur entre les mots */
            .breadcrumb-item + .breadcrumb-item::before {
                content: "›" !important; 
                padding: 0 15px !important; /* Espace autour du symbole */
                color: #adadad !important;
                font-size: 18px;
            }

            /* 4. Couleurs Bordeaux Acropole */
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

            /* Espace sous le fil d'ariane pour ne pas coller au titre */
            .page-content.pt-50 {
                padding-top: 40px !important;
            }
        `}</style>
    );
}