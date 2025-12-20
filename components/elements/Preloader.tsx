'use client';
import { useState, useEffect } from 'react';
import Image from 'next/image';
import { usePathname } from 'next/navigation';

export default function Preloader() {
    const [loading, setLoading] = useState(true);
    const pathname = usePathname();

    useEffect(() => {
        setLoading(true);
        const timer = setTimeout(() => {
            setLoading(false);
        }, 1000); // On laisse un peu plus de temps pour voir l'animation rapide

        return () => clearTimeout(timer);
    }, [pathname]);

    if (!loading) return null;

    return (
        <div id="preloader-active">
            <div className="preloader d-flex align-items-center justify-content-center">
                <div className="preloader-inner position-relative">
                    <div className="text-center">
                        <div className="logo-container">
                            <Image 
                                src="/assets/imgs/theme/logo.svg" 
                                alt="Chargement..." 
                                width={180} 
                                height={60}
                                className="logo-animation"
                                priority
                            />
                        </div>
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



                .logo-animation {
                    width: auto;
                    height: auto;
                    /* Animation de va-et-vient rapide (0.6s) */
                    animation: fastPulse 0.6s infinite ease-in-out;
                }

                @keyframes fastPulse {
                    0% {
                        transform: scale(1);
                    }
                    50% {
                        transform: scale(1.2); /* Zoom plus prononcé */
                    }
                    100% {
                        transform: scale(1);
                    }
                }
            `}</style>
        </div>
    );
}