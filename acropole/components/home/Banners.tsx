'use client';
import Link from 'next/link';

export default function Banners() {
    return (
        <section className="banners mb-25">
            <div className="container">
                <div className="row">
                    
                    {/* Bannière 1 : Apparition immédiate (delay 0) */}
                    <div className="col-lg-4 col-md-6">
                        <div 
                            className="banner-img wow animate__animated animate__fadeInUp" 
                            data-aos="fade-up" 
                            data-aos-delay="0"
                        >
                            <img src="/assets/imgs/banner/banner-1.png" alt="" />
                            <div className="banner-text">
                                <h4>Everyday Fresh & <br />Clean with Our<br />Products</h4>
                                <Link href="/shop" className="btn btn-xs">
                                    Shop Now <i className="fi-rs-arrow-small-right"></i>
                                </Link>
                            </div>
                        </div>
                    </div>

                    {/* Bannière 2 : Délai de 200ms */}
                    <div className="col-lg-4 col-md-6">
                        <div 
                            className="banner-img wow animate__animated animate__fadeInUp" 
                            data-aos="fade-up" 
                            data-aos-delay="200"
                        >
                            <img src="/assets/imgs/banner/banner-2.png" alt="" />
                            <div className="banner-text">
                                <h4>Make your Breakfast<br />Healthy and Easy</h4>
                                <Link href="/shop" className="btn btn-xs">
                                    Shop Now <i className="fi-rs-arrow-small-right"></i>
                                </Link>
                            </div>
                        </div>
                    </div>

                    {/* Bannière 3 : Délai de 400ms (Masquée sur mobile) */}
                    <div className="col-lg-4 d-md-none d-lg-flex">
                        <div 
                            className="banner-img mb-sm-0 wow animate__animated animate__fadeInUp" 
                            data-aos="fade-up" 
                            data-aos-delay="400"
                        >
                            <img src="/assets/imgs/banner/banner-3.png" alt="" />
                            <div className="banner-text">
                                <h4>The best Organic <br />Products Online</h4>
                                <Link href="/shop" className="btn btn-xs">
                                    Shop Now <i className="fi-rs-arrow-small-right"></i>
                                </Link>
                            </div>
                        </div>
                    </div>

                </div>
            </div>
        </section>
    );
}