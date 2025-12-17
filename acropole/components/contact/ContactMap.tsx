'use client';
import { useState, useEffect } from 'react';
// On utilise l'import dynamique pour éviter les erreurs "window is not defined"
import dynamic from 'next/dynamic'; 
import 'leaflet/dist/leaflet.css';

// Coordonnées de la Boulangerie Acropole (Yaoundé)
const POSITION: [number, number] = [3.8583331, 11.521816];

// Création du composant Map interne
const MapComponent = () => {
    // Import des composants React-Leaflet uniquement côté client
    const { MapContainer, TileLayer, Marker, Popup } = require('react-leaflet');
    const L = require('leaflet');

    // Correction de l'icône par défaut de Leaflet qui bug souvent avec Next.js
    const icon = L.icon({
        iconUrl: "https://unpkg.com/leaflet@1.7.1/dist/images/marker-icon.png",
        iconRetinaUrl: "https://unpkg.com/leaflet@1.7.1/dist/images/marker-icon-2x.png",
        shadowUrl: "https://unpkg.com/leaflet@1.7.1/dist/images/marker-shadow.png",
        iconSize: [25, 41],
        iconAnchor: [12, 41],
        popupAnchor: [1, -34],
    });

    return (
        <MapContainer center={POSITION} zoom={15} scrollWheelZoom={false} style={{ height: "100%", width: "100%" }}>
            <TileLayer
                attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
                url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
            />
            <Marker position={POSITION} icon={icon}>
                <Popup>
                    <strong>Boulangerie Pâtisserie Acropole</strong><br />
                    Rue de l'aéroport, Yaoundé.
                </Popup>
            </Marker>
        </MapContainer>
    );
};

export default function ContactMap() {
    const [isMounted, setIsMounted] = useState(false);

    useEffect(() => {
        setIsMounted(true);
    }, []);

    if (!isMounted) {
        return (
            <section className="container mb-50">
                <div className="border-radius-15 overflow-hidden" style={{ height: '400px', backgroundColor: '#e2e2e2', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                    <p>Chargement de la carte...</p>
                </div>
            </section>
        );
    }

    return (
        <section className="container mb-50">
            <div className="border-radius-15 overflow-hidden" style={{ height: '400px', zIndex: 1 }}>
                <MapComponent />
            </div>
        </section>
    );
}