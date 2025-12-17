'use client';
import Link from 'next/link';

export default function BottomColumns() {
    const columns = [
        { title: "Top Selling", products: [1, 2, 3] },
        { title: "Trending Products", products: [4, 5, 6] },
        { title: "Recently Added", products: [7, 8, 9] },
        { title: "Top Rated", products: [10, 11, 12] },
    ];

    return (
        <section className="section-padding mb-30">
            <div className="container">
                <div className="row">
                    {columns.map((col, i) => (
                        <div 
                            className="col-xl-3 col-lg-4 col-md-6 mb-sm-5 mb-md-0" 
                            key={i} 
                            // L'animation cascade (i * 100ms) pour que les colonnes apparaissent une par une
                            data-aos="fade-up" 
                            data-aos-delay={i * 100}
                        >
                            <h4 className="section-title style-1 mb-30 animated animated">{col.title}</h4>
                            <div className="product-list-small animated animated">
                                {col.products.map((id) => (
                                    <article className="row align-items-center hover-up" key={id}>
                                        <figure className="col-md-4 mb-0">
                                            <Link href="/shop">
                                                <img src={`/assets/imgs/shop/thumbnail-${id}.jpg`} alt="" />
                                            </Link>
                                        </figure>
                                        <div className="col-md-8 mb-0">
                                            <h6><Link href="/shop">Nestle Original Coffee-Mate Creamer</Link></h6>
                                            <div className="product-rate-cover">
                                                <div className="product-rate d-inline-block">
                                                    <div className="product-rating" style={{ width: "90%" }}></div>
                                                </div>
                                                <span className="font-small ml-5 text-muted"> (4.0)</span>
                                            </div>
                                            <div className="product-price">
                                                <span>$32.85</span>
                                                <span className="old-price">$33.8</span>
                                            </div>
                                        </div>
                                    </article>
                                ))}
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}