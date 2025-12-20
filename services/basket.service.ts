import apiClient from '@/lib/api-client';
import { 
  BasketItemDto, 
  Discount, 
  DiscountDto, 
  PaginatedResponse 
} from '@/types/api';

/**
 * SERVICE PANIER ET PROMOTIONS (BASKET & DISCOUNTS)
 * Gère les interactions avec le panier utilisateur et les coupons de réduction.
 */
export const BasketService = {

  // ==========================================
  // --- SECTION : PANIER (BASKETS) ---
  // ==========================================

  /**
   * Récupère tous les articles du panier pour un utilisateur spécifique.
   */
  getBasketItems: async (userId?: string): Promise<BasketItemDto[]> => {
    const response = await apiClient.get('/api/Baskets', { 
      params: { userId } 
    });
    return response.data;
  },

  /**
   * Récupère les articles du panier avec pagination.
   */
  getBasketItemsPaginated: async (
    userId?: string, 
    index: number = 0, 
    size: number = 10
  ): Promise<PaginatedResponse<BasketItemDto>> => {
    const response = await apiClient.get('/api/Baskets/paginated', {
      params: { userId, index, size }
    });
    return response.data;
  },

  /**
   * Récupère un article précis du panier via son identifiant unique.
   */
  getBasketItemById: async (basketItemId: number): Promise<BasketItemDto> => {
    const response = await apiClient.get(`/api/Baskets/${basketItemId}`);
    return response.data;
  },

  /**
   * Ajoute un nouveau produit au panier.
   */
  addToBasket: async (itemData: BasketItemDto): Promise<BasketItemDto> => {
    const response = await apiClient.post('/api/Baskets', itemData);
    return response.data;
  },

  /**
   * Met à jour les informations d'un article (quantité, etc.).
   */
  updateBasketItem: async (basketItemId: number, itemData: BasketItemDto): Promise<BasketItemDto> => {
    const response = await apiClient.put(`/api/Baskets/${basketItemId}`, itemData);
    return response.data;
  },

  /**
   * Supprime un article du panier.
   */
  removeFromBasket: async (basketItemId: number): Promise<void> => {
    await apiClient.delete(`/api/Baskets/${basketItemId}`);
  },

  /**
   * Valide et applique un coupon de réduction au panier actuel.
   * Correction : On utilise Promise<void> car l'API renvoie seulement un statut 200 OK.
   */
  applyDiscountToBasket: async (userId: string, discountCode: string): Promise<void> => {
    await apiClient.post('/api/Baskets/apply-discount', null, {
      params: { userId, discountCode }
    });
  },


  // ==========================================
  // --- SECTION : RÉDUCTIONS (DISCOUNTS) ---
  // ==========================================

  /**
   * Récupère la liste de tous les coupons disponibles.
   */
  getAllDiscounts: async (type?: string, status?: string): Promise<Discount[]> => {
    const response = await apiClient.get('/api/Discounts', {
      params: { type, status }
    });
    return response.data;
  },

  /**
   * Liste paginée des réductions (Admin).
   */
  getDiscountsPaginated: async (
    index: number = 0, 
    size: number = 10, 
    type?: string, 
    status?: string
  ): Promise<PaginatedResponse<Discount>> => {
    const response = await apiClient.get('/api/Discounts/paginated', {
      params: { index, size, type, status }
    });
    return response.data;
  },

  /**
   * Récupère les détails complets d'une réduction via son code.
   */
  getDiscountByCode: async (code: string): Promise<Discount> => {
    const response = await apiClient.get(`/api/Discounts/${code}`);
    return response.data;
  },

  /**
   * Crée un nouveau coupon (Admin).
   */
  createDiscount: async (discountData: DiscountDto): Promise<Discount> => {
    const response = await apiClient.post('/api/Discounts', discountData);
    return response.data;
  },

  /**
   * Modifie un coupon (Admin).
   */
  updateDiscount: async (code: string, discountData: DiscountDto): Promise<Discount> => {
    const response = await apiClient.put(`/api/Discounts/${code}`, discountData);
    return response.data;
  },

  /**
   * Supprime un coupon (Admin).
   */
  deleteDiscount: async (code: string): Promise<void> => {
    await apiClient.delete(`/api/Discounts/${code}`);
  }
};