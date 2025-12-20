'use client';

import React, { createContext, useContext, useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { User, LoginDto } from '@/types/api';
import { AuthService } from '@/services/auth.service';
// 1. IMPORT DE LA LIBRAIRIE
import { jwtDecode } from "jwt-decode"; 

// Interface pour le contenu du Token (Standard .NET Identity)
interface DecodedToken {
  sub?: string;          // ID utilisateur
  unique_name?: string;  // Nom d'utilisateur
  email?: string;        // Email
  given_name?: string;   // Prénom (souvent ici)
  family_name?: string;  // Nom de famille
  role?: string;         // Rôle (Admin/Customer)
  exp?: number;          // Date d'expiration
  [key: string]: any;
}

interface ApiError {
  response?: { status: number; data?: unknown };
}

interface LooseApiResponse {
  accessToken?: string;
  token?: string;
  Token?: string;
  access_token?: string;
  data?: { token?: string };
  [key: string]: unknown;
}

interface AuthContextType {
  user: User | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  login: (credentials: LoginDto) => Promise<void>;
  logout: () => void;
}

const AuthContext = createContext<AuthContextType>({} as AuthContextType);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const router = useRouter();

  // --- FONCTION POUR EXTRAIRE LES DONNÉES DU TOKEN ---
  const getUserFromToken = (token: string): User | null => {
    try {
      const decoded = jwtDecode<DecodedToken>(token);
      console.log("🔓 Données décodées du Token :", decoded);

      // On reconstruit l'utilisateur avec les vraies infos du serveur contenues dans le token
      return {
        id: decoded.sub || 'unknown',
        // Le serveur met souvent le nom dans 'unique_name' ou 'given_name'
        firstName: decoded.given_name || decoded.unique_name || 'Utilisateur',
        lastName: decoded.family_name || '',
        email: decoded.email || '',
        role: decoded.role
      } as unknown as User;
    } catch (e) {
      console.error("Impossible de décoder le token", e);
      return null;
    }
  };

  // 1. Chargement initial
  useEffect(() => {
    const initAuth = async () => {
      const token = typeof window !== 'undefined' ? localStorage.getItem('accessToken') : null;

      if (!token) {
        setIsLoading(false);
        return;
      }

      try {
        // A. On essaie la méthode propre (API)
        const userData = await AuthService.getCurrentUser();
        setUser(userData);
      } catch (error: unknown) {
        const apiError = error as ApiError;

        // B. Si l'API plante (500), on utilise le TOKEN comme source de vérité
        if (apiError.response && apiError.response.status === 500) {
            console.warn("⚠️ API Profil HS (500). Lecture des infos depuis le Token.");
            const userFromToken = getUserFromToken(token);
            
            if (userFromToken) {
                setUser(userFromToken);
            } else {
                // Si même le token est illisible, on déconnecte
                localStorage.removeItem('accessToken');
                setUser(null);
            }
        } else {
            localStorage.removeItem('accessToken');
            setUser(null);
        }
      } finally {
        setIsLoading(false);
      }
    };

    initAuth();
  }, []);

  // 2. Fonction de Login
  const login = async (credentials: LoginDto) => {
    setIsLoading(true);
    try {
      const response = await AuthService.login(credentials);
      
      const res = response as unknown as LooseApiResponse;
      const tokenToStore = 
        res.accessToken || res.token || res.Token || res.access_token || res.data?.token || 
        (typeof response === 'string' ? response : null);

      if (tokenToStore) {
        localStorage.setItem('accessToken', tokenToStore);
        
        try {
            // Tentative appel API
            const userData = await AuthService.getCurrentUser();
            setUser(userData);
            router.push('/'); 
        } catch (profileError: unknown) {
            console.warn("⚠️ Login OK mais API Profil HS. Utilisation des données du Token.");
            
            // --- C'EST ICI QU'ON RÉCUPÈRE LE VRAI NOM ---
            // On ne coupe plus l'email manuellement. 
            // On lit ce que le serveur a mis dans le jeton crypté.
            const userFromToken = getUserFromToken(tokenToStore);
            
            if (userFromToken) {
                setUser(userFromToken);
            } else {
                // Fallback ultime si le token est vide (très rare)
                setUser({ id: 'temp', firstName: 'Utilisateur', lastName: '', email: '' });
            }
            
            router.push('/'); 
        }
      } else {
          throw new Error("Aucun token reçu.");
      }
    } catch (error) {
      throw error;
    } finally {
      setIsLoading(false);
    }
  };

  const logout = () => {
    localStorage.removeItem('accessToken');
    setUser(null);
    router.push('/login');
  };

  return (
    <AuthContext.Provider value={{ user, isAuthenticated: !!user, isLoading, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => useContext(AuthContext);