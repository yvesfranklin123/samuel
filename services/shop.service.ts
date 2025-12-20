import apiClient from '@/lib/api-client';
import axios from 'axios'; // Assurez-vous d'importer axios directement si besoin pour une instance propre

/**
 * SERVICE BOUTIQUE (SHOP)
 * Regroupe les appels vers /api/Categories, /api/Products et /api/ProductImages
 */
export const ShopService = {

  // ==========================================
  // --- SECTION : CATÉGORIES ---
  // ==========================================

  /** * Récupère toutes les catégories (pour le menu Header) 
   */
  getCategories: async () => {
    const response = await apiClient.get('/api/Categories');
    return response.data;
  },

  /** * Récupère les catégories avec pagination (pour l'admin) 
   */
  getCategoriesPaginated: async (index = 0, size = 10) => {
    const response = await apiClient.get('/api/Categories/paginated', { 
      params: { index, size } 
    });
    return response.data;
  },

  /** * Récupère une catégorie par son ID 
   */
  getCategoryById: async (id: number) => {
    const response = await apiClient.get(`/api/Categories/${id}`);
    return response.data;
  },

  /** * Crée une catégorie (Formulaire avec image binaire)
   * NOTE: On laisse Axios gérer le 'multipart/form-data' et le boundary automatiquement ici.
   */


  createCategory: async (formData: FormData) => {
    // On utilise apiClient mais on surcharge totalement les headers
    const response = await apiClient.post('/api/Categories', formData, {
      headers: {
        'Content-Type': 'multipart/form-data', // Indique qu'on envoie du multipart
      },
      // Cette ligne est cruciale si vous avez des intercepteurs qui transforment la data
      transformRequest: (data, headers) => {
        return data; // Ne rien toucher, laisser le FormData tel quel
      }
    });
    return response.data;
  },

  /** * Crée une SOUS-catégorie 
   */
  createSubCategory: async (formData: FormData) => {
    const response = await apiClient.post('/api/Categories/subcategories', formData, {
      headers: {
        'Content-Type': 'multipart/form-data',
      },
      transformRequest: (data, headers) => {
        return data; 
      }
    });
    return response.data;
  },

  /** * Met à jour une catégorie existante 
   */
  updateCategory: async (categoryId: number, formData: FormData) => {
    const response = await apiClient.put(`/api/Categories/${categoryId}`, formData);
    return response.data;
  },





  /** * Met à jour une SOUS-catégorie existante 
   * Endpoint: PUT /api/Categories/subcategories/{id}
   */
  updateSubCategory: async (id: number, formData: FormData) => {
    const response = await apiClient.put(`/api/Categories/subcategories/${id}`, formData, {
      headers: { 'Content-Type': 'multipart/form-data' },
      transformRequest: (data) => data
    });
    return response.data;
  },

  /** * Supprime une catégorie 
   */
  deleteCategory: async (id: number) => {
    const response = await apiClient.delete(`/api/Categories/${id}`);
    return response.data;
  },

  // --- SOUS-CATÉGORIES ---

  /** * Crée une SOUS-catégorie 
   * Endpoint spécifique : /api/Categories/subcategories
   */


  /** * Récupère les sous-catégories, optionnellement filtrées par CategoryId 
   */
  getSubCategories: async (categoryId?: number) => {
    const response = await apiClient.get('/api/Categories/subcategories', { 
      params: { categoryId } 
    });
    return response.data;
  },

  /** * Récupère les sous-catégories paginées 
   */
  getSubCategoriesPaginated: async (index = 0, size = 10, categoryId?: number) => {
    const response = await apiClient.get('/api/Categories/subcategories/paginated', {
      params: { index, size, categoryId }
    });
    return response.data;
  },

  /** * Supprime une sous-catégorie 
   */
  deleteSubCategory: async (id: number) => {
    const response = await apiClient.delete(`/api/Categories/subcategories/${id}`);
    return response.data;
  },


  // ==========================================
  // --- SECTION : PRODUITS ---
  // ==========================================

  /** * Récupère tous les produits 
   */


  // ==========================================
  // --- SECTION : IMAGES DE PRODUITS ---
  // ==========================================

  /** * Récupère les images d'un produit spécifique 
   */
  getProductImages: async (productId?: string) => {
    const response = await apiClient.get('/api/ProductImages', { 
      params: { productId } 
    });
    return response.data;
  },

  /** * Ajoute une image à un produit 
   */


  /** * Supprime une image de produit 
   */
  deleteProductImage: async (imageId: string) => {
    const response = await apiClient.delete(`/api/ProductImages/${imageId}`);
    return response.data;
  },

  getProducts: async () => {
    const response = await apiClient.get('/api/Products');
    return response.data;
  },

// ... dans ShopService

  /** Récupère les produits paginés (avec filtre optionnel) */
// services/shop.service.ts

  getProductsPaginated: async (index = 0, size = 12, categoryId?: number, sort?: string) => {
      const params: any = { index, size };
      
      if (categoryId) params.categoryId = categoryId;
      if (sort) params.sort = sort; // Assurez-vous que votre Backend gère ce paramètre

      const response = await apiClient.get('/api/Products/paginated', { params });
      return response.data;
  },

  getProductById: async (id: string) => {
    const response = await apiClient.get(`/api/Products/${id}`);
    return response.data;
  },

  /** * Crée un produit 
   * CORRECTION IMPORTANTE : transformRequest pour bloquer la conversion JSON 
   */
  createProduct: async (formData: FormData) => {
    const response = await apiClient.post('/api/Products', formData, {
      headers: {
        'Content-Type': 'multipart/form-data',
      },
      transformRequest: (data) => data // <--- C'EST LA CLÉ DU SUCCÈS
    });
    return response.data;
  },

  /** * Met à jour un produit 
   */
  updateProduct: async (id: string, formData: FormData) => {
    const response = await apiClient.put(`/api/Products/${id}`, formData, {
      headers: {
        'Content-Type': 'multipart/form-data',
      },
      transformRequest: (data) => data // <--- ICI AUSSI
    });
    return response.data;
  },

  deleteProduct: async (id: string) => {
    const response = await apiClient.delete(`/api/Products/${id}`);
    return response.data;
  },
  
  addProductImage: async (formData: FormData) => {
    const response = await apiClient.post('/api/ProductImages', formData, {
      headers: {
        'Content-Type': 'multipart/form-data',
      },
      transformRequest: (data) => data // Crucial pour éviter l'erreur 400
    });
    return response.data;
  },
};