'use client';
import Link from 'next/link';

export default function FourBanners() {
    return (
        <section className="section-padding">
            <div className="container">
                <div className="row">
                    {[16, 17, 18, 19].map((num, i) => (
                        <div className="col-lg-3 col-md-6" key={i}>
                            <div className="banner-img style-6" data-aos="fade-up" data-aos-delay={i * 100}>
                                <img src={`/assets/imgs/banner/banner-${num}.png`} alt="" />
                                <div className="banner-text">
                                    <h6 className="mb-10 mt-30">Everyday Fresh with<br />Our Products</h6>
                                    <p>Go to supplier</p>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}