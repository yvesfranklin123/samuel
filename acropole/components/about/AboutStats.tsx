'use client';
import CountUp from 'react-countup';

export default function AboutStats() {
    // Données pour rendre le code plus propre (DRY)
    const stats = [
        { count: 12, text: "Glorious years" },
        { count: 36, text: "Happy clients" },
        { count: 58, text: "Projects complete" },
        { count: 24, text: "Team advisor" },
        { count: 26, text: "Products Sale" },
    ];

    return (
        <section className="container mb-50 d-none d-md-block">
            <div className="row about-count">
                {stats.map((item, index) => (
                    <div className="col-lg-1-5 col-md-6 text-center mb-lg-0 mb-md-5" key={index}>
                        <h1 className="heading-1">
                            <span className="count">
                                <CountUp 
                                    end={item.count}    // Le chiffre final
                                    duration={2}        // Durée en secondes
                                    enableScrollSpy     // Déclenche l'animation au scroll
                                    scrollSpyOnce       // Ne le fait qu'une seule fois
                                />
                            </span>
                            +
                        </h1>
                        <h4>{item.text}</h4>
                    </div>
                ))}
            </div>
        </section>
    );
}