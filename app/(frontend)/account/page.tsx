'use client';

import { useState } from 'react';

// --- COMPOSANTS GLOBAUX ---
import Breadcrumb from "@/components/elements/Breadcrumb";
import Newsletter from "@/components/home/Newsletter";
import FeatureIcons from '@/components/home/FeatureIcons';

// --- AUTHENTIFICATION ---
import AuthGuard from '@/components/auth/AuthGuard';

// --- COMPOSANTS ACCOUNT (ONGLETS) ---
import AccountMenu from "@/components/account/AccountMenu";
import TabDashboard from "@/components/account/TabDashboard";
import TabOrders from "@/components/account/TabOrders";
import TabTrackOrders from "@/components/account/TabTrackOrders";
import TabAddress from "@/components/account/TabAddress";
import TabAccountDetails from "@/components/account/TabAccountDetails";

export default function AccountPage() {
    // État pour gérer l'onglet actif (par défaut 'dashboard')
    const [activeTab, setActiveTab] = useState('dashboard');

    return (
        <AuthGuard>
            <main className="main pages">
                {/* --- HEADER DE LA PAGE --- */}
                <Breadcrumb parent="Pages" sub="My Account" />

                <div className="page-content pt-150 pb-150">
                    <div className="container">
                        <div className="row">
                            <div className="col-lg-10 m-auto">
                                <div className="row">
                                    
                                    {/* --- COLONNE GAUCHE : MENU --- */}
                                    <div className="col-md-3">
                                        <AccountMenu 
                                            activeTab={activeTab} 
                                            setActiveTab={setActiveTab} 
                                        />
                                    </div>

                                    {/* --- COLONNE DROITE : CONTENU DYNAMIQUE --- */}
                                    <div className="col-md-9">
                                        <div className="tab-content account dashboard-content pl-50">
                                            
                                            {/* Onglet : Dashboard */}
                                            <div className={`tab-pane fade ${activeTab === 'dashboard' ? 'active show' : ''}`}>
                                                <TabDashboard />
                                            </div>

                                            {/* Onglet : Commandes */}
                                            <div className={`tab-pane fade ${activeTab === 'orders' ? 'active show' : ''}`}>
                                                <TabOrders />
                                            </div>

                                            {/* Onglet : Suivi de commande */}
                                            <div className={`tab-pane fade ${activeTab === 'track-orders' ? 'active show' : ''}`}>
                                                <TabTrackOrders />
                                            </div>

                                            {/* Onglet : Adresses */}
                                            <div className={`tab-pane fade ${activeTab === 'address' ? 'active show' : ''}`}>
                                                <TabAddress />
                                            </div>

                                            {/* Onglet : Détails du compte */}
                                            <div className={`tab-pane fade ${activeTab === 'account-detail' ? 'active show' : ''}`}>
                                                <TabAccountDetails />
                                            </div>

                                        </div>
                                    </div>

                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* --- FOOTER ELEMENTS --- */}
                <Newsletter />
                <FeatureIcons />
            </main>
        </AuthGuard>
    );
}