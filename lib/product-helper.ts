const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000';

/**
 * Extrait l'URL de l'image principale d'un produit.
 * Gère : Tableaux complexes, URLs signées (AWS/DigitalOcean), URLs relatives.
 */
export const getImageUrl = (product: any): string => {
    // Image par défaut si produit null
    if (!product) return "/assets/imgs/theme/upload.svg"; 

    let rawUrl = "";

    // 1. ANALYSE : On cherche l'URL brute dans le bazar de l'API
    
    // Cas A : Tableau d'objets images (Votre cas actuel avec DigitalOcean)
    if (product.images && Array.isArray(product.images)) {
        // On vire les nulls et on cherche une url valide
        const validImages = product.images.filter((img: any) => img && img.url);
        
        if (validImages.length > 0) {
            // On cherche la principale, sinon la première
            const mainImg = validImages.find((img: any) => img.isMain);
            rawUrl = mainImg ? mainImg.url : validImages[0].url;
        }
    }

    // Cas B : Propriétés directes (simples)
    if (!rawUrl) {
        if (product.imageUrl) rawUrl = product.imageUrl;
        else if (product.pictureUrl) rawUrl = product.pictureUrl;
        else if (product.imageUrls && Array.isArray(product.imageUrls) && product.imageUrls.length > 0) {
            rawUrl = product.imageUrls[0]; // Parfois c'est un tableau de strings
        }
    }

    // Cas C : Toujours rien trouvé ? Image par défaut du thème
    if (!rawUrl) return "/assets/imgs/shop/product-1-1.jpg";


    // 2. NETTOYAGE & CONSTRUCTION DE L'URL FINALE

    // Si c'est déjà une URL web complète (https://...), on ne touche à rien !
    if (rawUrl.startsWith('http://') || rawUrl.startsWith('https://')) {
        return rawUrl;
    }

    // Sinon, c'est une image locale (ex: "uploads/img.png"), on ajoute l'API URL devant
    // On nettoie les slashs et tildes parasites
    const cleanPath = rawUrl.replace(/\\/g, '/').replace('~', '').replace(/^\//, '');
    
    return `${API_BASE_URL}/${cleanPath}`;
};

// Alias pour compatibilité admin
export const getProductImage = getImageUrl;

/**
 * Helper Stock
 */
export const getStockStatus = (product: any) => {
    if (!product) return { label: "Inconnu", color: "text-muted" };
    const qty = Number(product.stockQuantity ?? product.StockQuantity ?? 0);
    if (qty > 0) return { label: "En Stock", color: "text-success", inStock: true };
    return { label: "Rupture", color: "text-danger", inStock: false };
};

/**
 * Helper Prix
 */
export const formatPrice = (price: any): string => {
    const num = Number(price);
    if (isNaN(num)) return "0 FCFA";
    return num.toLocaleString('fr-FR').replace(/\s/g, ' ') + " FCFA";
};