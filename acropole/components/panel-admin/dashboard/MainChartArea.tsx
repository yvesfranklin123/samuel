'use client';

import Link from "next/link";
import Image from "next/image";
// Assurez-vous d'importer les icônes depuis 'react-icons/io5' pour être cohérent avec le reste
import { IoAdd, IoPlayCircleOutline, IoTrendingUp } from "react-icons/io5";

// Import du composant graphique que nous avons créé précédemment
import SalesChart from "./SalesChart";

export default function MainChartArea() {
    
    // Données factices pour les nouveaux membres
    const newMembers = [
        { name: "Patric Adams", role: "Sanfrancisco", img: "avatar-4.png" },
        { name: "Dilan Specter", role: "Sanfrancisco", img: "avatar-2.png" },
        { name: "Tomas Baker", role: "Sanfrancisco", img: "avatar-3.png" },
    ];

    return (
        <div className="col-xl-8 col-lg-12">
            
            {/* --- GRAPHIQUE DES VENTES --- */}
            <div className="card mb-4">
                <article className="card-body">
                    <h5 className="card-title">Sale statistics</h5>
                    
                    {/* Intégration du composant ChartJS */}
                    <div style={{ position: 'relative', height: '300px', width: '100%' }}>
                        <SalesChart />
                    </div>
                </article>
            </div>

            <div className="row">
                
                {/* --- NOUVEAUX MEMBRES --- */}
                <div className="col-lg-5">
                    <div className="card mb-4">
                        <article className="card-body">
                            <h5 className="card-title">New Members</h5>
                            <div className="new-member-list">
                                {newMembers.map((member, i) => (
                                    <div className="d-flex align-items-center justify-content-between mb-4" key={i}>
                                        <div className="d-flex align-items-center">
                                            {/* Image avec chemin admin-assets */}
                                            <img 
                                                src={`/admin-assets/imgs/people/${member.img}`} 
                                                alt={member.name} 
                                                className="avatar" 
                                                style={{ width: '40px', height: '40px', borderRadius: '50%', marginRight: '10px', objectFit: 'cover' }} 
                                            />
                                            <div>
                                                <h6>{member.name}</h6>
                                                <p className="text-muted font-xs">{member.role}</p>
                                            </div>
                                        </div>
                                        <Link href="#" className="btn btn-xs">
                                            <IoAdd style={{ verticalAlign: 'middle', marginRight: '2px' }} /> Add
                                        </Link>
                                    </div>
                                ))}
                            </div>
                        </article>
                    </div>
                </div>

                {/* --- ACTIVITÉS RÉCENTES --- */}
                <div className="col-lg-7">
                    <div className="card mb-4">
                        <article className="card-body">
                            <h5 className="card-title">Recent activities</h5>
                            <ul className="verti-timeline list-unstyled font-sm">
                                <li className="event-list">
                                    <div className="event-timeline-dot">
                                        <IoPlayCircleOutline className="font-xxl" />
                                    </div>
                                    <div className="media">
                                        <div className="me-3">
                                            <h6>
                                                <span>Today</span> 
                                                <IoTrendingUp className="text-brand ml-15 d-inline-block" style={{ marginLeft: '15px' }} />
                                            </h6>
                                        </div>
                                        <div className="media-body">
                                            <div>Lorem ipsum dolor sit amet consectetur</div>
                                        </div>
                                    </div>
                                </li>
                                <li className="event-list active">
                                    <div className="event-timeline-dot">
                                        <IoPlayCircleOutline className="font-xxl animation-fade-right" />
                                    </div>
                                    <div className="media">
                                        <div className="me-3">
                                            <h6>
                                                <span>17 May</span> 
                                                <IoTrendingUp className="text-brand ml-15 d-inline-block" style={{ marginLeft: '15px' }} />
                                            </h6>
                                        </div>
                                        <div className="media-body">
                                            <div>Debitis nesciunt voluptatum dicta reprehenderit</div>
                                        </div>
                                    </div>
                                </li>
                                <li className="event-list">
                                    <div className="event-timeline-dot">
                                        <IoPlayCircleOutline className="font-xxl" />
                                    </div>
                                    <div className="media">
                                        <div className="me-3">
                                            <h6>
                                                <span>13 May</span> 
                                                <IoTrendingUp className="text-brand ml-15 d-inline-block" style={{ marginLeft: '15px' }} />
                                            </h6>
                                        </div>
                                        <div className="media-body">
                                            <div>Accusamus voluptatibus voluptas.</div>
                                        </div>
                                    </div>
                                </li>
                            </ul>
                        </article>
                    </div>
                </div>
            </div>
        </div>
    );
}