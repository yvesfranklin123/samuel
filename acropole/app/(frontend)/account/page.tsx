'use client';
import { useState } from 'react';
import Breadcrumb from "@/components/elements/Breadcrumb";
import Newsletter from "@/components/home/Newsletter";

// Import des composants Account
import AccountMenu from "@/components/account/AccountMenu";
import TabDashboard from "@/components/account/TabDashboard";
import TabOrders from "@/components/account/TabOrders";
import TabTrackOrders from "@/components/account/TabTrackOrders";
import TabAddress from "@/components/account/TabAddress";
import TabAccountDetails from "@/components/account/TabAccountDetails";
import FeatureIcons from '@/components/home/FeatureIcons';

export default function AccountPage() {
    // État pour gérer l'onglet actif (par défaut 'dashboard')
    const [activeTab, setActiveTab] = useState('dashboard');

    return (
        <main className="main pages">
            <Breadcrumb parent="Pages" sub="My Account" />

            <div className="page-content pt-150 pb-150">
                <div className="container">
                    <div className="row">
                        <div className="col-lg-10 m-auto">
                            <div className="row">
                                
                                {/* --- COLONNE GAUCHE : MENU --- */}
                                <div className="col-md-3">
                                    <AccountMenu activeTab={activeTab} setActiveTab={setActiveTab} />
                                </div>

                                {/* --- COLONNE DROITE : CONTENU DYNAMIQUE --- */}
                                <div className="col-md-9">
                                    <div className="tab-content account dashboard-content pl-50">
                                        
                                        <div className={`tab-pane fade ${activeTab === 'dashboard' ? 'active show' : ''}`}>
                                            <TabDashboard />
                                        </div>

                                        <div className={`tab-pane fade ${activeTab === 'orders' ? 'active show' : ''}`}>
                                            <TabOrders />
                                        </div>

                                        <div className={`tab-pane fade ${activeTab === 'track-orders' ? 'active show' : ''}`}>
                                            <TabTrackOrders />
                                        </div>

                                        <div className={`tab-pane fade ${activeTab === 'address' ? 'active show' : ''}`}>
                                            <TabAddress />
                                        </div>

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

            <Newsletter />
            <FeatureIcons />
        </main>
    );
}