'use client';
import { useState, useEffect } from 'react';
import Image from 'next/image';
import { usePathname } from 'next/navigation'; // <--- Import important

export default function Preloader() {
    const [loading, setLoading] = useState(true);
    const pathname = usePathname(); // On récupère l'URL actuelle

    useEffect(() => {
        // Étape 1 : On active le chargement dès qu'on détecte un changement de page (ou au premier chargement)
        setLoading(true);

        // Étape 2 : On attend un peu (ex: 800ms) pour laisser l'animation se jouer
        const timer = setTimeout(() => {
            setLoading(false);
        }, 800); 

        // Nettoyage du timer si le composant est démonté
        return () => clearTimeout(timer);
        
    }, [pathname]); // <--- Le useEffect se déclenche à chaque fois que 'pathname' change

    if (!loading) return null;

    return (
        <div id="preloader-active">
            <div className="preloader d-flex align-items-center justify-content-center">
                <div className="preloader-inner position-relative">
                    <div className="text-center">
                        <Image 
                            src="/assets/imgs/theme/loading.gif" 
                            alt="loading" 
                            width={100} 
                            height={100}
                            style={{ width: 'auto', height: 'auto' }}
                            priority
                        />
                    </div>
                </div>
            </div>
            
            <style jsx global>{`
                #preloader-active {
                    position: fixed;
                    top: 0;
                    left: 0;
                    right: 0;
                    bottom: 0;
                    background-color: #fff;
                    z-index: 999999;
                    display: flex;
                    justify-content: center;
                    align-items: center;
                }
            `}</style>
        </div>
    );
}