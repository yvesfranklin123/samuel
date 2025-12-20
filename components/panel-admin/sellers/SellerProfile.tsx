'use client';

import Link from "next/link";
import { MdArrowBack, MdLaunch } from "react-icons/md";

// Interface complexe pour un profil complet
export interface SellerProfileData {
    companyName: string;
    address: string;
    logo: string;
    totalSales: string;
    revenue: string;
    manager: string;
    email: string;
    phone: string;
    mapImage: string;
    products: Array<{
        name: string;
        price: string;
        img: string;
    }>;
}

export default function SellerProfile({ data }: { data: SellerProfileData }) {
    return (
        <>
            <div className="content-header">
                <Link href="/panel-admin/sellers">
                    <MdArrowBack style={{verticalAlign: 'middle', marginRight: '5px'}}/> Go back 
                </Link>
            </div>

            <div className="card mb-4">
                <div className="card-header bg-brand-2" style={{ height: "150px" }}></div>
                <div className="card-body">
                    <div className="row">
                        {/* Logo Vendeur */}
                        <div className="col-xl col-lg flex-grow-0" style={{ flexBasis: "230px" }}>
                            <div className="img-thumbnail shadow w-100 bg-white position-relative text-center" style={{ height: "190px", width: "200px", marginTop: "-120px" }}>
                                <img src={`/admin-assets/imgs/brands/${data.logo}`} className="center-xy img-fluid" alt="Logo Brand" style={{position: 'absolute', top: '50%', left: '50%', transform: 'translate(-50%, -50%)'}} />
                            </div>
                        </div>
                        
                        {/* Info Principale */}
                        <div className="col-xl col-lg">
                            <h3>{data.companyName}</h3>
                            <p>{data.address}</p>
                        </div>
                        
                        {/* Actions */}
                        <div className="col-xl-4 text-md-end">
                            <select className="form-select w-auto d-inline-block me-2">
                                <option>Actions</option>
                                <option>Disable shop</option>
                                <option>Analyze</option>
                                <option>Something</option>
                            </select>
                            <Link href="#" className="btn btn-primary"> 
                                View live <MdLaunch style={{verticalAlign: 'middle', marginLeft: '5px'}}/> 
                            </Link>
                        </div>
                    </div>

                    <hr className="my-4" />
                    
                    <div className="row g-4">
                        <div className="col-md-12 col-lg-4 col-xl-2">
                            <article className="box">
                                <p className="mb-0 text-muted">Total sales:</p>
                                <h5 className="text-success">{data.totalSales}</h5>
                                <p className="mb-0 text-muted">Revenue:</p>
                                <h5 className="text-success mb-0">{data.revenue}</h5>
                            </article>
                        </div>
                        
                        <div className="col-sm-6 col-lg-4 col-xl-3">
                            <h6>Contacts</h6>
                            <p>
                                Manager: {data.manager} <br />
                                {data.email} <br />
                                {data.phone}
                            </p>
                        </div>
                        
                        <div className="col-sm-6 col-lg-4 col-xl-3">
                            <h6>Address</h6>
                            <p>
                                {data.address} <br />
                                Postal code: 62639
                            </p>
                        </div>
                        
                        <div className="col-sm-6 col-xl-4 text-xl-end">
                            {/* Carte (Image statique pour l'instant) */}
                            <div className="mapbox position-relative d-inline-block">
                                <img src={`/admin-assets/imgs/misc/${data.mapImage}`} className="rounded2" height="120" alt="map" style={{borderRadius: '10px'}} />
                                <span className="map-pin" style={{ top: "50px", left: "100px", position: 'absolute', width: '10px', height: '10px', background: 'red', borderRadius: '50%' }}></span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            <div className="card mb-4">
                <div className="card-body">
                    <h3 className="card-title">Products by seller</h3>
                    <div className="row">
                        {data.products.map((prod, i) => (
                            <div className="col-xl-2 col-lg-3 col-md-6" key={i}>
                                <div className="card card-product-grid">
                                    <Link href="#" className="img-wrap"> 
                                        <img src={`/admin-assets/imgs/items/${prod.img}`} alt="Product" /> 
                                    </Link>
                                    <div className="info-wrap">
                                        <Link href="#" className="title">{prod.name}</Link>
                                        <div className="price mt-1">{prod.price}</div>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </>
    );
}