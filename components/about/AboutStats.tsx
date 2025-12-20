'use client';
import CountUp from 'react-countup';

export default function AboutStats() {
    const stats = [
        { count: 15, text: "Années d'expertise" },
        { count: 2500, text: "Clients satisfaits / jour" },
        { count: 50, text: "Produits artisanaux" },
        { count: 120, text: "Collaborateurs dévoués" },
        { count: 10, text: "Points de distribution" },
    ];

    return (
        <section className="container mb-50 d-none d-md-block">
            <div className="row about-count">
                {stats.map((item, index) => (
                    <div className="col-lg-1-5 col-md-6 text-center mb-lg-0 mb-md-5" key={index}>
                        <h1 className="heading-1">
                            <span className="count">
                                <CountUp end={item.count} duration={2} enableScrollSpy scrollSpyOnce />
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