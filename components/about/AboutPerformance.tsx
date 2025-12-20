'use client';

export default function AboutBreadcrumbFix() {
    const brandColor = '#721c24';

    return (
        <>
            <style jsx global>{`
                /* 1. Faire monter le bloc de navigation (Home > Pages > About) */
                .page-header.breadcrumb-wrap {
                    padding: 15px 0 !important; /* Réduit l'espace interne */
                    margin-top: -10px !important; /* Fait monter le bloc vers le header */
                    background-color: #f7f8f9; /* Couleur de fond standard */
                }

                /* 2. Aligner les éléments sur une seule ligne */
                .breadcrumb {
                    display: flex !important;
                    align-items: center !important;
                    justify-content: flex-start !important;
                    margin-bottom: 0 !important;
                }

                /* 3. Couleur bordeaux pour les liens actifs ou au survol */
                .breadcrumb a:hover {
                    color: ${brandColor} !important;
                }
                
                .breadcrumb-item.active {
                    color: ${brandColor} !important;
                    font-weight: bold;
                }

                /* Suppression des espaces inutiles en haut du titre de la page */
                .page-content.pt-50 {
                    padding-top: 30px !important;
                }
            `}</style>
        </>
    );
}