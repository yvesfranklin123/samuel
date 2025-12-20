import apiClient from '@/lib/api-client';
import { 
  ProductReview, 
  PollDto, 
  PollQuestionDto, 
  PollAnswerDto, 
  PollUserParticipationDto,
  PaginatedResponse 
} from '@/types/api';

/**
 * SERVICE ENGAGEMENT & FEEDBACK
 * Gère les avis produits et le système de sondages (Polls).
 */
export const EngagementService = {

  // ==========================================
  // --- SECTION : AVIS PRODUITS (REVIEWS) ---
  // ==========================================

  /**
   * Récupère tous les avis, filtrables par produit ou utilisateur.
   */
  getProductReviews: async (productId?: string, userId?: string): Promise<ProductReview[]> => {
    const response = await apiClient.get('/api/ProductReviews', {
      params: { productId, userId }
    });
    return response.data;
  },

  /**
   * Récupère les avis avec pagination.
   */
  getReviewsPaginated: async (
    index: number = 0, 
    length: number = 10, 
    productId?: string, 
    userId?: string
  ): Promise<PaginatedResponse<ProductReview>> => {
    const response = await apiClient.get('/api/ProductReviews/paginated', {
      params: { index, length, productId, userId }
    });
    return response.data;
  },

  /**
   * Récupère un avis spécifique via son identifiant unique.
   */
  getReviewById: async (reviewId: number): Promise<ProductReview> => {
    const response = await apiClient.get(`/api/ProductReviews/${reviewId}`);
    return response.data;
  },

  /**
   * Publie un nouvel avis sur un produit.
   * Utilise FormData car l'API accepte du multipart/form-data.
   */
  postReview: async (reviewData: FormData): Promise<ProductReview> => {
    const response = await apiClient.post('/api/ProductReviews', reviewData, {
      headers: { 'Content-Type': 'multipart/form-data' }
    });
    return response.data;
  },

  /**
   * Modifie un avis existant.
   */
  updateReview: async (reviewId: number, reviewData: FormData): Promise<ProductReview> => {
    const response = await apiClient.put(`/api/ProductReviews/${reviewId}`, reviewData, {
      headers: { 'Content-Type': 'multipart/form-data' }
    });
    return response.data;
  },

  /**
   * Supprime un avis définitvement.
   */
  deleteReview: async (reviewId: number): Promise<void> => {
    await apiClient.delete(`/api/ProductReviews/${reviewId}`);
  },


  // ==========================================
  // --- SECTION : SONDAGES (POLLS) ---
  // ==========================================

  /**
   * Liste tous les sondages disponibles.
   */
  getPolls: async (): Promise<PollDto[]> => {
    const response = await apiClient.get('/api/Polls');
    return response.data;
  },

  /**
   * Récupère les questions d'un sondage spécifique.
   */
  getPollQuestions: async (pollId?: number): Promise<PollQuestionDto[]> => {
    const response = await apiClient.get('/api/Polls/questions', {
      params: { pollId }
    });
    return response.data;
  },

  /**
   * Récupère les réponses possibles pour une question donnée.
   */
  getPollAnswers: async (pollQuestionId?: number): Promise<PollAnswerDto[]> => {
    const response = await apiClient.get('/api/Polls/answers', {
      params: { pollQuestionId }
    });
    return response.data;
  },

  /**
   * Enregistre la participation d'un utilisateur à un sondage.
   */
  submitParticipation: async (participation: PollUserParticipationDto): Promise<void> => {
    await apiClient.post('/api/Polls/participations', participation);
  },

  /**
   * Enregistre la réponse précise d'un utilisateur à une question.
   */
  submitUserAnswer: async (answerData: { pollUserParticipationId: number; pollAnswerId: number; answerText?: string }): Promise<void> => {
    await apiClient.post('/api/Polls/user-answers', answerData);
  },

  // --- ADMINISTRATION DES SONDAGES (POUR PANEL ADMIN) ---

  /**
   * Crée un nouveau sondage (Admin).
   */
  createPoll: async (poll: PollDto): Promise<PollDto> => {
    const response = await apiClient.post('/api/Polls', poll);
    return response.data;
  },

  /**
   * Supprime un sondage par son ID (Admin).
   */
  deletePoll: async (id: number): Promise<void> => {
    await apiClient.delete(`/api/Polls/${id}`);
  }
};