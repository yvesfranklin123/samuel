'use client';
import Link from 'next/link';

export default function HomeSidebar() {
    return (
        <>
            {/* --- WIDGET 1 : CATÉGORIES --- */}
            <div className="sidebar-widget widget-category-2 mb-30" data-aos="fade-up" data-aos-delay="0">
                <h5 className="section-title style-1 mb-30">Category</h5>
                <ul>
                    <li>
                        <Link href="/shop"> <img src="/assets/imgs/theme/icons/category-1.svg" alt="" />Milks & Dairies</Link>
                        <span className="count">30</span>
                    </li>
                    <li>
                        <Link href="/shop"> <img src="/assets/imgs/theme/icons/category-2.svg" alt="" />Clothing</Link>
                        <span className="count">35</span>
                    </li>
                    <li>
                        <Link href="/shop"> <img src="/assets/imgs/theme/icons/category-3.svg" alt="" />Pet Foods </Link>
                        <span className="count">42</span>
                    </li>
                    <li>
                        <Link href="/shop"> <img src="/assets/imgs/theme/icons/category-4.svg" alt="" />Baking material</Link>
                        <span className="count">68</span>
                    </li>
                    <li>
                        <Link href="/shop"> <img src="/assets/imgs/theme/icons/category-5.svg" alt="" />Fresh Fruit</Link>
                        <span className="count">87</span>
                    </li>
                </ul>
            </div>

            {/* --- WIDGET 2 : FILTRE PAR PRIX --- */}
            <div className="sidebar-widget price_range range mb-30" data-aos="fade-up" data-aos-delay="100">
                <h5 className="section-title style-1 mb-30">Fill by price</h5>
                <div className="price-filter">
                    <div className="price-filter-inner">
                        {/* Placeholder pour le slider JS */}
                        <div id="slider-range" className="mb-20"></div>
                        <div className="d-flex justify-content-between">
                            <div className="caption">From: <strong id="slider-range-value1" className="text-brand">$500</strong></div>
                            <div className="caption">To: <strong id="slider-range-value2" className="text-brand">$1000</strong></div>
                        </div>
                    </div>
                </div>
                <div className="list-group">
                    <div className="list-group-item mb-10 mt-10">
                        <label className="fw-900">Color</label>
                        <div className="custome-checkbox">
                            <input className="form-check-input" type="checkbox" name="checkbox" id="exampleCheckbox1" value="" />
                            <label className="form-check-label" htmlFor="exampleCheckbox1"><span>Red (56)</span></label>
                            <br />
                            <input className="form-check-input" type="checkbox" name="checkbox" id="exampleCheckbox2" value="" />
                            <label className="form-check-label" htmlFor="exampleCheckbox2"><span>Green (78)</span></label>
                            <br />
                            <input className="form-check-input" type="checkbox" name="checkbox" id="exampleCheckbox3" value="" />
                            <label className="form-check-label" htmlFor="exampleCheckbox3"><span>Blue (54)</span></label>
                        </div>
                        <label className="fw-900 mt-15">Item Condition</label>
                        <div className="custome-checkbox">
                            <input className="form-check-input" type="checkbox" name="checkbox" id="exampleCheckbox11" value="" />
                            <label className="form-check-label" htmlFor="exampleCheckbox11"><span>New (1506)</span></label>
                            <br />
                            <input className="form-check-input" type="checkbox" name="checkbox" id="exampleCheckbox21" value="" />
                            <label className="form-check-label" htmlFor="exampleCheckbox21"><span>Refurbished (27)</span></label>
                            <br />
                            <input className="form-check-input" type="checkbox" name="checkbox" id="exampleCheckbox31" value="" />
                            <label className="form-check-label" htmlFor="exampleCheckbox31"><span>Used (45)</span></label>
                        </div>
                    </div>
                </div>
                <Link href="/shop" className="btn btn-sm btn-default"><i className="fi-rs-filter mr-5"></i> Filter</Link>
            </div>

            {/* --- WIDGET 3 : NOUVEAUX PRODUITS --- */}
            <div className="sidebar-widget product-sidebar mb-30 p-30 bg-grey border-radius-10" data-aos="fade-up" data-aos-delay="200">
                <h5 className="section-title style-1 mb-30">New products</h5>
                
                <div className="single-post clearfix">
                    <div className="image">
                        <img src="/assets/imgs/shop/thumbnail-3.jpg" alt="#" />
                    </div>
                    <div className="content pt-10">
                        <h5><Link href="/shop/product/1">Chen Cardigan</Link></h5>
                        <p className="price mb-0 mt-5">$99.50</p>
                        <div className="product-rate">
                            <div className="product-rating" style={{width: "90%"}}></div>
                        </div>
                    </div>
                </div>
                
                <div className="single-post clearfix">
                    <div className="image">
                        <img src="/assets/imgs/shop/thumbnail-4.jpg" alt="#" />
                    </div>
                    <div className="content pt-10">
                        <h6><Link href="/shop/product/2">Chen Sweater</Link></h6>
                        <p className="price mb-0 mt-5">$89.50</p>
                        <div className="product-rate">
                            <div className="product-rating" style={{width: "80%"}}></div>
                        </div>
                    </div>
                </div>

                <div className="single-post clearfix">
                    <div className="image">
                        <img src="/assets/imgs/shop/thumbnail-5.jpg" alt="#" />
                    </div>
                    <div className="content pt-10">
                        <h6><Link href="/shop/product/3">Colorful Jacket</Link></h6>
                        <p className="price mb-0 mt-5">$25</p>
                        <div className="product-rate">
                            <div className="product-rating" style={{width: "60%"}}></div>
                        </div>
                    </div>
                </div>
            </div>

            {/* --- WIDGET 4 : BANNIÈRE LATÉRALE --- */}
            {/* C'est elle qui sera visiblement en bas à gauche */}
            <div 
                className="banner-img mb-lg-0 d-lg-block d-none" 
                data-aos="fade-up" 
                data-aos-delay="300"
            >
                <img 
                    src="/assets/imgs/banner/banner-11.png" 
                    alt="organic juice" 
                    style={{
                        width: '100%', 
                        height: 'auto',
                        borderRadius: '10px',
                        display: 'block'
                    }} 
                />
                <div className="banner-text">
                    <span>Organic</span>
                    <h4>
                        Save 17% <br />
                        on <span className="text-brand">Organic</span><br />
                        Juice
                    </h4>
                </div>
            </div>
        </>
    );
}