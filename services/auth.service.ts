import apiClient from '@/lib/api-client';
import { 
  LoginDto, 
  RefreshTokenDto, 
  ResetPasswordDto, 
  User, 
  CreateUserDto, 
  UpdateUserDto, 
  PaginatedResponse 
} from '@/types/api';

/**
 * SERVICE D'AUTHENTIFICATION ET DE GESTION DES UTILISATEURS
 * Centralise tous les appels vers les endpoints /api/Users
 */
export const AuthService = {
  
  // --- AUTHENTIFICATION ---

  /**
   * Connecte un utilisateur et retourne les jetons d'accès.
   * Endpoint: POST /api/Users/login
   */
  login: async (credentials: LoginDto): Promise<{ accessToken: string; refreshToken: string }> => {
    const response = await apiClient.post('/api/Users/login', credentials);
    return response.data;
  },

  /**
   * Déconnecte l'utilisateur en invalidant ses sessions.
   * Endpoint: POST /api/Users/logout/userid/{userid}
   */
  logout: async (userId: string): Promise<void> => {
    await apiClient.post(`/api/Users/logout/userid/${userId}`);
  },

  /**
   * Rafraîchit le jeton d'accès expiré.
   * Endpoint: POST /api/Users/refresh-token
   */
  refreshToken: async (tokenData: RefreshTokenDto): Promise<{ accessToken: string; refreshToken: string }> => {
    const response = await apiClient.post('/api/Users/refresh-token', tokenData);
    return response.data;
  },

  // --- GESTION DU COMPTE (UTILISATEUR CONNECTÉ) ---

  /**
   * Récupère le profil complet de l'utilisateur actuellement authentifié.
   * Endpoint: GET /api/Users/current
   */
  getCurrentUser: async (): Promise<User> => {
    const response = await apiClient.get('/api/Users/current');
    return response.data;
  },

  /**
   * Met à jour les informations de profil de l'utilisateur.
   * Endpoint: PUT /api/Users
   */
  updateProfile: async (userData: UpdateUserDto): Promise<User> => {
    const response = await apiClient.put('/api/Users', userData);
    return response.data;
  },

  /**
   * Met à jour la photo de profil.
   * Utilise FormData pour l'envoi de fichier binaire.
   * Endpoint: PATCH /api/Users/update-picture
   */
  updateProfilePicture: async (userId: string, imageFile: File): Promise<void> => {
    const formData = new FormData();
    formData.append('userId', userId);
    formData.append('picture', imageFile);

    await apiClient.patch('/api/Users/update-picture', formData, {
      headers: {
        'Content-Type': 'multipart/form-data',
      },
    });
  },

  /**
   * Réinitialise le mot de passe d'un utilisateur.
   * Endpoint: PATCH /api/Users/reset-password
   */
  resetPassword: async (resetData: ResetPasswordDto): Promise<void> => {
    await apiClient.patch('/api/Users/reset-password', resetData);
  },

  // --- ADMINISTRATION (ADMIN PANEL) ---

  /**
   * Récupère la liste de tous les utilisateurs (pour l'admin).
   * Endpoint: GET /api/Users
   */
  getAllUsers: async (): Promise<User[]> => {
    const response = await apiClient.get('/api/Users');
    return response.data;
  },

  /**
   * Récupère les utilisateurs de manière paginée.
   * Endpoint: GET /api/Users/pages
   */
  getUsersPaginated: async (index: number = 0, size: number = 10): Promise<PaginatedResponse<User>> => {
    const response = await apiClient.get('/api/Users/pages', {
      params: { index, size }
    });
    return response.data;
  },

  /**
   * Crée un nouvel utilisateur (Inscription).
   * Endpoint: POST /api/Users
   */
  register: async (userData: CreateUserDto): Promise<User> => {
    const response = await apiClient.post('/api/Users', userData);
    return response.data;
  },

  /**
   * Récupère un utilisateur par son ID.
   * Endpoint: GET /api/Users/id/{id}
   */
  getUserById: async (id: string): Promise<User> => {
    const response = await apiClient.get(`/api/Users/id/${id}`);
    return response.data;
  },

  /**
   * Récupère un utilisateur par son adresse email.
   * Endpoint: GET /api/Users/email/{address}
   */
  getUserByEmail: async (email: string): Promise<User> => {
    const response = await apiClient.get(`/api/Users/email/${email}`);
    return response.data;
  },

  /**
   * Supprime définitivement un utilisateur de la base de données.
   * Endpoint: DELETE /api/Users
   */
  deleteUser: async (userId: string): Promise<void> => {
    await apiClient.delete('/api/Users', {
      params: { userId }
    });
  },

  /**
   * Active ou désactive le compte d'un utilisateur.
   * Endpoint: PATCH /api/Users/change-status
   */
  changeUserStatus: async (userId: string, status: boolean): Promise<void> => {
    await apiClient.patch('/api/Users/change-status', null, {
      params: { userId, status }
    });
  }
};