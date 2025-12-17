'use client';

export default function Newsletter() {
    
    // Fonction de gestion du formulaire
    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        // Logique d'inscription future (API)
        console.log("Inscription newsletter envoyée");
    };

    return (
        <section 
            className="newsletter mb-15" 
            data-aos="fade-up" 
            data-aos-delay="200"
        >
            <div className="container">
                <div className="row">
                    <div className="col-lg-12">
                        
                        {/* La classe 'newsletter-inner' est essentielle.
                           Elle est définie dans main.css et gère l'image de fond verte,
                           les bordures arrondies et le positionnement relatif.
                        */}
                        <div className="position-relative newsletter-inner">
                            
                            <div className="newsletter-content">
                                <h2 className="mb-20">
                                    Stay home & get your daily <br />
                                    needs from our shop
                                </h2>
                                <p className="mb-45">
                                    Start Your Daily Shopping with <span className="text-brand">Nest Mart</span>
                                </p>
                                
                                <form className="form-subcriber d-flex" onSubmit={handleSubmit}>
                                    <input type="email" placeholder="Your email address" required />
                                    <button className="btn" type="submit">Subscribe</button>
                                </form>
                            </div>

                            {/* Image décorative (Légumes/Panier à droite).
                                Elle se positionne automatiquement grâce au CSS du template.
                            */}
                            <img src="/assets/imgs/banner/banner-9.png" alt="newsletter" />
                            
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}