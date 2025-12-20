'use client';

import { useEffect } from "react";
import Link from "next/link";
// On utilise 'react-icons/md' pour correspondre au style Material Design du template original
import { MdPostAdd, MdChevronRight } from "react-icons/md";

// --- IMPORTS DES COMPOSANTS DÉCOUPÉS ---
// Assurez-vous d'avoir créé ces fichiers dans 'src/components/panel-admin/dashboard/'
import StatsArea from "@/components/panel-admin/dashboard/StatsArea";
import MainChartArea from "@/components/panel-admin/dashboard/MainChartArea";
import MarketingArea from "@/components/panel-admin/dashboard/MarketingArea";
import LatestOrders from "@/components/panel-admin/dashboard/LatestOrders";

export default function AdminDashboard() {

    // (Optionnel) Effet pour charger des scripts tiers si nécessaire
    useEffect(() => {
        // Ex: Initialisation de tooltips Bootstrap si vous en utilisez
    }, []);

    return (
        <section className="content-main">
            
            {/* --- EN-TÊTE DU DASHBOARD --- */}
            <div className="content-header">
                <div>
                    <h2 className="content-title card-title">Dashboard</h2>
                    <p>Whole data about your business here</p>
                </div>
                <div>
                    <Link href="#" className="btn btn-primary">
                        <MdPostAdd className="text-muted material-icons md-post_add" style={{marginRight: '5px', fontSize: '20px', verticalAlign: 'middle'}}/>
                        Create report
                    </Link>
                </div>
            </div>

            {/* --- ZONE 1 : STATISTIQUES (4 CARTES) --- */}
            {/* Affiche Revenu, Commandes, Produits, Gains Mensuels */}
            <StatsArea />

            <div className="row">
                
                {/* --- ZONE 2 : GRAPHIQUE PRINCIPAL & ACTIVITÉS (GAUCHE) --- */}
                {/* Contient le SalesChart (ventes/visiteurs) et la liste des nouveaux membres */}
                <MainChartArea />
                
                {/* --- ZONE 3 : MARKETING & REVENUS (DROITE) --- */}
                {/* Contient le RevenueChart (camembert) et les barres de progression marketing */}
                <MarketingArea />
            
            </div>

            {/* --- ZONE 4 : TABLEAU DES DERNIÈRES COMMANDES --- */}
            <LatestOrders />

            {/* --- ZONE 5 : PAGINATION --- */}
            <div className="pagination-area mt-30 mb-50">
                <nav aria-label="Page navigation example">
                    <ul className="pagination justify-content-start">
                        <li className="page-item active">
                            <Link className="page-link" href="#">01</Link>
                        </li>
                        <li className="page-item">
                            <Link className="page-link" href="#">02</Link>
                        </li>
                        <li className="page-item">
                            <Link className="page-link" href="#">03</Link>
                        </li>
                        <li className="page-item">
                            <Link className="page-link dot" href="#">...</Link>
                        </li>
                        <li className="page-item">
                            <Link className="page-link" href="#">16</Link>
                        </li>
                        <li className="page-item">
                            <Link className="page-link" href="#">
                                <MdChevronRight className="material-icons" />
                            </Link>
                        </li>
                    </ul>
                </nav>
            </div>

        </section>
    );
}