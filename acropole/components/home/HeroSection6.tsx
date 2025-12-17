'use client';
import Link from 'next/link';

export default function HeroSection6() {
    return (
        <section className="hero-3 position-relative align-items-center" style={{
            backgroundImage: "url('/assets/imgs/page/home-6-bg.jpg')", // Image de fond suggérée pour ce style
            backgroundSize: 'cover',
            backgroundPosition: 'center',
            padding: '150px 0' // Espacement pour centrer le contenu
        }}>
            <h2 className="mb-30 text-center text-brand-heading font-xxl" data-aos="fade-up" data-aos-delay="100">
                What are you looking for?
            </h2>
            
            {/* Barre de recherche centrale */}
            <form className="form-subcriber d-flex mb-30 text-center mx-auto" style={{maxWidth: '600px'}} data-aos="fade-up" data-aos-delay="300">
                <input type="email" placeholder="Search for items..." className="bg-white" />
                <button className="btn" type="submit">Search</button>
            </form>
            
            {/* Liens rapides */}
            <ul className="list-inline nav nav-tabs links font-xs text-center justify-content-center" data-aos="fade-up" data-aos-delay="500">
                <li className="list-inline-item nav-item">
                    <Link className="nav-link font-xs" href="/shop">Cake</Link>
                </li>
                <li className="list-inline-item nav-item">
                    <Link className="nav-link font-xs" href="/shop">Coffees</Link>
                </li>
                <li className="list-inline-item nav-item">
                    <Link className="nav-link font-xs" href="/shop">Pet Foods</Link>
                </li>
                <li className="list-inline-item nav-item">
                    <Link className="nav-link font-xs" href="/shop">Vegetables</Link>
                </li>
            </ul>
        </section>
    );
}