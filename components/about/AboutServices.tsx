export default function AboutServices() {
    const services = [
        { icon: "icon-1.svg", title: "Meilleurs Prix & Offres", desc: "La qualité Acropole accessible à toutes les bourses avec des promotions régulières." },
        { icon: "icon-2.svg", title: "Large Assortiment", desc: "Du pain de 125g aux gâteaux personnalisés, nous avons tout ce qu'il vous faut." },
        { icon: "icon-3.svg", title: "Livraison Rapide", desc: "Vos commandes livrées à domicile ou au bureau dans les meilleurs délais au Cameroun." },
        { icon: "icon-4.svg", title: "Retours Faciles", desc: "Une erreur sur la commande ? Notre service client réagit immédiatement pour vous satisfaire." },
        { icon: "icon-5.svg", title: "100% Satisfaction", desc: "Nos clients sont au centre de nos priorités. Votre sourire est notre réussite." },
        { icon: "icon-6.svg", title: "Ventes en Gros", desc: "Des solutions adaptées pour les revendeurs, boutiques et événements communautaires." },
    ];

    return (
        <section className="text-center mb-50">
            <h2 className="title style-3 mb-40">Pourquoi nous choisir ?</h2>
            <div className="row">
                {services.map((s, i) => (
                    <div className="col-lg-4 col-md-6 mb-24" key={i}>
                        <div className="featured-card">
                            <img src={`/assets/imgs/theme/icons/${s.icon}`} alt={s.title} />
                            <h4>{s.title}</h4>
                            <p>{s.desc}</p>
                            <a href="#">En savoir plus</a>
                        </div>
                    </div>
                ))}
            </div>
        </section>
    );
}