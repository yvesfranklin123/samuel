'use client';
import Link from 'next/link';

export default function Banner2() {
    return (
        <section className="banners mb-25">
            <div className="container">
                <div className="row">
                    <div className="col-lg-4 col-md-6">
                        <div className="banner-img" data-aos="fade-up" data-aos-delay="0">
                            <img src="/assets/imgs/banner/banner-5.png" alt="" className="img-fluid rounded-3" />
                            <div className="banner-text">
                                <h4>Seeds of Change <br />Organic Quinoa</h4>
                                <Link href="/shop" className="btn btn-xs">Shop Now <i className="fi-rs-arrow-small-right"></i></Link>
                            </div>
                        </div>
                    </div>
                    <div className="col-lg-4 col-md-6">
                        <div className="banner-img" data-aos="fade-up" data-aos-delay="200">
                            <img src="/assets/imgs/banner/banner-6.png" alt="" className="img-fluid rounded-3" />
                            <div className="banner-text">
                                <h4>Perdue Simply <br />Smart Organics</h4>
                                <Link href="/shop" className="btn btn-xs">Shop Now <i className="fi-rs-arrow-small-right"></i></Link>
                            </div>
                        </div>
                    </div>
                    <div className="col-lg-4 d-md-none d-lg-flex">
                        <div className="banner-img mb-sm-0" data-aos="fade-up" data-aos-delay="400">
                            <img src="/assets/imgs/banner/banner-7.png" alt="" className="img-fluid rounded-3" />
                            <div className="banner-text">
                                <h4>Signature Wood<br />Fired Mushroom</h4>
                                <Link href="/shop" className="btn btn-xs">Shop Now <i className="fi-rs-arrow-small-right"></i></Link>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}