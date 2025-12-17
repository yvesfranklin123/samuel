'use client';

export default function FeatureIcons() {
    const features = [
        { icon: "icon-1.svg", title: "Best prices & offers", text: "Orders $50 or more" },
        { icon: "icon-2.svg", title: "Free delivery", text: "24/7 amazing services" },
        { icon: "icon-3.svg", title: "Great daily deal", text: "When you sign up" },
        { icon: "icon-4.svg", title: "Wide assortment", text: "Mega Discounts" },
        { icon: "icon-5.svg", title: "Easy returns", text: "Within 30 days" },
    ];

    return (
        <section className="featured section-padding">
            <div className="container">
                <div className="row">
                    {features.map((f, i) => (
                        <div className="col-lg-1-5 col-md-4 col-12 col-sm-6 mb-md-4 mb-xl-0" key={i}>
                            <div 
                                className="banner-left-icon d-flex align-items-center" 
                                data-aos="fade-up" 
                                data-aos-delay={i * 200} // Délai progressif : 0, 200, 400, 600...
                            >
                                <div className="banner-icon">
                                    <img src={`/assets/imgs/theme/icons/${f.icon}`} alt="" />
                                </div>
                                <div className="banner-text">
                                    <h3 className="icon-box-title">{f.title}</h3>
                                    <p>{f.text}</p>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}