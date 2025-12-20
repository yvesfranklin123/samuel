import axios, { AxiosError, AxiosResponse, InternalAxiosRequestConfig } from 'axios';

// 1. Définir l'URL de base (Proxy ou URL directe selon votre choix précédent)
const API_URL = process.env.NEXT_PUBLIC_API_URL || '/api_proxy'; 

const apiClient = axios.create({
  baseURL: API_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// 2. Intercepteur de REQUÊTE (Ajout du Token)
apiClient.interceptors.request.use(
  (config: InternalAxiosRequestConfig) => {
    if (typeof window !== 'undefined') {
      const token = localStorage.getItem('accessToken');
      if (token && config.headers) {
        config.headers.Authorization = `Bearer ${token}`;
      }
    }
    return config;
  },
  (error: unknown) => {
    return Promise.reject(error);
  }
);

// 3. Intercepteur de RÉPONSE (Gestion globale des erreurs)
apiClient.interceptors.response.use(
  (response: AxiosResponse) => {
    return response;
  },
  (error: AxiosError) => {
    // On vérifie si error.response existe pour éviter de crasher sur une erreur réseau pure
    if (error.response) {
      const status = error.response.status;

      // Cas : Session expirée ou Token invalide (401)
      if (status === 401) {
        if (typeof window !== 'undefined') {
          // Optionnel : Nettoyage automatique, mais attention aux boucles
          // localStorage.removeItem('accessToken');
        }
      }
      
      // Cas : Erreur Serveur (500)
      if (status === 500) {
        // On change console.error en console.warn pour que ce soit moins effrayant
        // car on gère cette erreur dans le AuthContext maintenant.
        console.warn("⚠️ Le serveur a retourné une erreur 500 (Intercepté par api-client).");
      }
    } else {
      console.error("Erreur réseau ou CORS (Pas de réponse du serveur).");
    }
    
    // IMPORTANT : On rejette la promesse pour que le AuthContext puisse attraper l'erreur
    return Promise.reject(error);
  }
);

export default apiClient;