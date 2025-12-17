import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/elements/Breadcrumb";
import Newsletter from "@/components/home/Newsletter";
import { IoSearchOutline, IoAppsOutline, IoFilterOutline, IoLocationOutline, IoCallOutline, IoArrowForward } from "react-icons/io5";
import FeatureIcons from "@/components/home/FeatureIcons";

export const metadata: Metadata = {
  title: "Nest - Vendors List",
  description: "List of all vendors (List View)",
};

export default function VendorsList() {
    // Mêmes données
    const vendors = [
        { id: 1, name: "Nature Food", logo: "vendor-1.png", productsCount: 380, since: 2012, rating: 4.0, address: "5171 W Campbell Ave undefined Kent, Utah 53127 United States", phone: "(+91) - 540-025-124553", badges: { hot: true } },
        { id: 2, name: "Mrs. Smith's Pie", logo: "vendor-7.png", productsCount: 233, since: 2012, rating: 4.0, address: "5171 W Campbell Ave undefined Kent, Utah 53127 United States", phone: "(+91) - 540-025-124553", badges: { best: true } },
        { id: 3, name: "Red Baron", logo: "vendor-8.png", productsCount: 143, since: 2012, rating: 4.0, address: "5171 W Campbell Ave undefined Kent, Utah 53127 United States", phone: "(+91) - 540-025-124553" },
        { id: 4, name: "Noodle Soup", logo: "vendor-2.png", productsCount: 56, since: 2012, rating: 4.0, address: "5171 W Campbell Ave undefined Kent, Utah 53127 United States", phone: "(+91) - 540-025-124553", badges: { hot: true } },
        { id: 5, name: "Maruchan Ram", logo: "vendor-3.png", productsCount: 87, since: 2012, rating: 4.0, address: "5171 W Campbell Ave undefined Kent, Utah 53127 United States", phone: "(+91) - 540-025-124553" },
        { id: 6, name: "Totino's Pizza", logo: "vendor-9.png", productsCount: 89, since: 2012, rating: 4.0, address: "5171 W Campbell Ave undefined Kent, Utah 53127 United States", phone: "(+91) - 540-025-124553" },
    ];

  return (
    <main className="main pages mb-80">
      <Breadcrumb parent="Home" sub="Vendors List" />

      <div className="page-content pt-50">
        <div className="container">
            <div className="archive-header-2 text-center">
                <h1 className="display-2 mb-50">Vendors List</h1>
                <div className="row">
                    <div className="col-lg-5 mx-auto">
                        <div className="sidebar-widget-2 widget_search mb-50">
                            <div className="search-form">
                                <form action="#">
                                    <input type="text" placeholder="Search vendors (by name or ID)..." />
                                    <button type="submit"><IoSearchOutline /></button>
                                </form>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            <div className="row mb-50">
                <div className="col-12 col-lg-8 mx-auto">
                    <div className="shop-product-fillter">
                        <div className="totall-product">
                            <p>We have <strong className="text-brand">780</strong> vendors now</p>
                        </div>
                        <div className="sort-by-product-area">
                            <div className="sort-by-cover mr-10">
                                <div className="sort-by-product-wrap">
                                    <div className="sort-by"><span><IoAppsOutline className="mr-5"/>Show:</span></div>
                                    <div className="sort-by-dropdown-wrap"><span> 50 <i className="fi-rs-angle-small-down"></i></span></div>
                                </div>
                            </div>
                            <div className="sort-by-cover">
                                <div className="sort-by-product-wrap">
                                    <div className="sort-by"><span><IoFilterOutline className="mr-5"/>Sort by:</span></div>
                                    <div className="sort-by-dropdown-wrap"><span> Featured <i className="fi-rs-angle-small-down"></i></span></div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            <div className="row vendor-grid">
                {vendors.map(vendor => (
                    <div className="col-lg-6 col-md-6 col-12 col-sm-6" key={vendor.id}>
                        <div className="vendor-wrap style-2 mb-40">
                            {vendor.badges && (
                                <div className="product-badges product-badges-position product-badges-mrg">
                                    {vendor.badges.hot && <span className="hot">Mall</span>}
                                    {vendor.badges.best && <span className="best">Preferred</span>}
                                </div>
                            )}
                            <div className="vendor-img-action-wrap">
                                <div className="vendor-img">
                                    <Link href={`/vendors/${vendor.id}`}>
                                        <img className="default-img" src={`/assets/imgs/vendor/${vendor.logo}`} alt="" />
                                    </Link>
                                </div>
                                <div className="mt-10">
                                    <span className="font-small total-product">{vendor.productsCount} products</span>
                                </div>
                            </div>
                            <div className="vendor-content-wrap">
                                <div className="mb-30">
                                    <div className="product-category">
                                        <span className="text-muted">Since {vendor.since}</span>
                                    </div>
                                    <h4 className="mb-5"><Link href={`/vendors/${vendor.id}`}>{vendor.name}</Link></h4>
                                    <div className="product-rate-cover">
                                        <div className="product-rate d-inline-block">
                                            <div className="product-rating" style={{ width: `${vendor.rating * 20}%` }}></div>
                                        </div>
                                        <span className="font-small ml-5 text-muted"> ({vendor.rating.toFixed(1)})</span>
                                    </div>
                                    <div className="vendor-info d-flex justify-content-between align-items-end mt-30">
                                        <ul className="contact-infor text-muted">
                                            <li><IoLocationOutline className="mr-5" /><strong>Address: </strong> <span>{vendor.address}</span></li>
                                            <li><IoCallOutline className="mr-5" /><strong>Call Us:</strong><span>{vendor.phone}</span></li>
                                        </ul>
                                        <Link href={`/vendors/${vendor.id}`} className="btn btn-xs">Visit Store <IoArrowForward className="ml-5"/></Link>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                ))}
            </div>

            <div className="pagination-area mt-20 mb-20">
                <nav aria-label="Page navigation example">
                    <ul className="pagination justify-content-start">
                        <li className="page-item"><Link className="page-link" href="#"><i className="fi-rs-arrow-small-left"></i></Link></li>
                        <li className="page-item"><Link className="page-link" href="#">1</Link></li>
                        <li className="page-item active"><Link className="page-link" href="#">2</Link></li>
                        <li className="page-item"><Link className="page-link" href="#">3</Link></li>
                        <li className="page-item"><Link className="page-link dot" href="#">...</Link></li>
                        <li className="page-item"><Link className="page-link" href="#">6</Link></li>
                        <li className="page-item"><Link className="page-link" href="#"><i className="fi-rs-arrow-small-right"></i></Link></li>
                    </ul>
                </nav>
            </div>
        </div>
      </div>
      <Newsletter />
      <FeatureIcons />
    </main>
  );
}