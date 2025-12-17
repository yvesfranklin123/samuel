export default function AboutServices() {
    const services = [
        { icon: "icon-1.svg", title: "Best Prices & Offers" },
        { icon: "icon-2.svg", title: "Wide Assortment" },
        { icon: "icon-3.svg", title: "Free Delivery" },
        { icon: "icon-4.svg", title: "Easy Returns" },
        { icon: "icon-5.svg", title: "100% Satisfaction" },
        { icon: "icon-6.svg", title: "Great Daily Deal" },
    ];

    return (
        <section className="text-center mb-50">
            <h2 className="title style-3 mb-40">What We Provide?</h2>
            <div className="row">
                {services.map((s, i) => (
                    <div className="col-lg-4 col-md-6 mb-24" key={i}>
                        <div className="featured-card">
                            <img src={`/assets/imgs/theme/icons/${s.icon}`} alt="" />
                            <h4>{s.title}</h4>
                            <p>There are many variations of passages of Lorem Ipsum available, but the majority have suffered alteration in some form</p>
                            <a href="#">Read more</a>
                        </div>
                    </div>
                ))}
            </div>
        </section>
    );
}