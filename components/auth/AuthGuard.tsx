'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/contexts/AuthContext';
import Preloader from '@/components/elements/Preloader'; // Ton composant de chargement existant

export default function AuthGuard({ children }: { children: React.ReactNode }) {
  const { isAuthenticated, isLoading } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (!isLoading && !isAuthenticated) {
      // Si le chargement est fini et que le visiteur n'est pas connecté : DEHORS !
      router.push('/login');
    }
  }, [isLoading, isAuthenticated, router]);

  // Pendant qu'on vérifie, on affiche un écran de chargement
  if (isLoading) {
    return <Preloader />;
  }

  // Si non connecté, on n'affiche rien (en attendant la redirection)
  if (!isAuthenticated) {
    return null;
  }

  // Si tout est bon, on affiche la page protégée
  return <>{children}</>;
}