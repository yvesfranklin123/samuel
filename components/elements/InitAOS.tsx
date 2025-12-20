'use client';
import { useEffect } from 'react';
import AOS from 'aos';

export default function InitAOS() {
    useEffect(() => {
        AOS.init({
            duration: 1000, // Durée de l'animation en ms
            once: true,     // L'animation ne se joue qu'une fois
            easing: 'ease-out',
        });
    }, []);

    return null; // Ce composant n'affiche rien visuellement
}