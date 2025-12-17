'use client';
import RevenueChart from "./RevenueChart"; // Import du graphique créé à l'étape 2

export default function MarketingArea() {
    const channels = [
        { name: "Facebook", value: 15 },
        { name: "Instagram", value: 65 },
        { name: "Google", value: 51 },
        { name: "Twitter", value: 80 },
        { name: "Other", value: 80 },
    ];

    return (
        <div className="col-xl-4 col-lg-12">
            
            {/* --- GRAPHIQUE REVENUS --- */}
            <div className="card mb-4">
                <article className="card-body">
                    <h5 className="card-title">Revenue Base on Area</h5>
                    {/* On affiche le composant graphique ici */}
                    <RevenueChart />
                </article>
            </div>

            <div className="card mb-4">
                <article className="card-body">
                    <h5 className="card-title">Marketing Chanel</h5>
                    {channels.map((channel, i) => (
                        <div key={i} className="mb-3">
                            <span className="text-muted font-xs">{channel.name}</span>
                            <div className="progress mb-3">
                                <div className="progress-bar" role="progressbar" style={{ width: `${channel.value}%` }}>{channel.value}%</div>
                            </div>
                        </div>
                    ))}
                </article>
            </div>
        </div>
    );
}