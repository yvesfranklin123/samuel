import apiClient from '@/lib/api-client';
import { SettingDto, PaginatedResponse } from '@/types/api';

/**
 * SERVICE DE CONFIGURATION (SETTINGS)
 * Permet de gérer les paramètres globaux du système.
 */
export const SettingsService = {

  /**
   * Récupère la liste de tous les paramètres du système.
   * Endpoint: GET /api/Settings
   */
  getAllSettings: async (): Promise<SettingDto[]> => {
    const response = await apiClient.get('/api/Settings');
    return response.data;
  },

  /**
   * Récupère les paramètres de manière paginée.
   * Utile pour l'affichage dans un tableau de bord admin.
   * Endpoint: GET /api/Settings/paginated
   */
  getSettingsPaginated: async (
    index: number = 0, 
    size: number = 10
  ): Promise<PaginatedResponse<SettingDto>> => {
    const response = await apiClient.get('/api/Settings/paginated', {
      params: { index, size }
    });
    return response.data;
  },

  /**
   * Récupère un paramètre spécifique par son nom.
   * Endpoint: GET /api/Settings/{settingName}
   */
  getSettingByName: async (settingName: string): Promise<SettingDto> => {
    const response = await apiClient.get(`/api/Settings/${settingName}`);
    return response.data;
  },

  /**
   * Crée un nouveau paramètre de configuration.
   * Endpoint: POST /api/Settings
   */
  createSetting: async (settingData: SettingDto): Promise<SettingDto> => {
    const response = await apiClient.post('/api/Settings', settingData);
    return response.data;
  },

  /**
   * Met à jour un paramètre existant.
   * Endpoint: PUT /api/Settings
   */
  updateSetting: async (settingData: SettingDto): Promise<SettingDto> => {
    const response = await apiClient.put('/api/Settings', settingData);
    return response.data;
  },

  /**
   * Supprime un paramètre par son nom.
   * Endpoint: DELETE /api/Settings/{settingName}
   */
  deleteSetting: async (settingName: string): Promise<void> => {
    await apiClient.delete(`/api/Settings/${settingName}`);
  }
};