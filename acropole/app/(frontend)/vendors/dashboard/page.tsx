import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/elements/Breadcrumb";
import Newsletter from "@/components/home/Newsletter";
import ProductGridFull from "@/components/shop/ProductGridFull";
import FeatureIcons from "@/components/home/FeatureIcons";

export const metadata: Metadata = {
  title: "Nest - Vendor Dashboard",
  description: "Vendor management dashboard",
};

export default function VendorDashboard() {
  return (
    <main className="main pages">
      <Breadcrumb parent="Vendor" sub="Dashboard" />

      <div className="page-content pt-50">
        <div className="container">
            <h1 className="display-2 mt-30 pb-30">Dashboard</h1>
            <hr className="mb-80" />
            <div className="row">
                <div className="col-lg-9">
                    <h3 className="mb-30">Recent Orders</h3>
                    <div className="table-responsive">
                        <table className="table">
                            <thead>
                                <tr>
                                    <th>Order</th>
                                    <th>Date</th>
                                    <th>Status</th>
                                    <th>Total</th>
                                    <th>Actions</th>
                                </tr>
                            </thead>
                            <tbody>
                                <tr>
                                    <td>#1357</td>
                                    <td>March 45, 2020</td>
                                    <td>Processing</td>
                                    <td>$125.00 for 2 item</td>
                                    <td><Link href="#" className="btn-small d-block">View</Link></td>
                                </tr>
                                <tr>
                                    <td>#2468</td>
                                    <td>June 29, 2020</td>
                                    <td>Completed</td>
                                    <td>$364.00 for 5 item</td>
                                    <td><Link href="#" className="btn-small d-block">View</Link></td>
                                </tr>
                                <tr>
                                    <td>#2366</td>
                                    <td>August 02, 2020</td>
                                    <td>Completed</td>
                                    <td>$280.00 for 3 item</td>
                                    <td><Link href="#" className="btn-small d-block">View</Link></td>
                                </tr>
                            </tbody>
                        </table>
                    </div>
                </div>
                <div className="col-lg-3">
                    <div className="primary-sidebar">
                        <div className="sidebar-widget product-sidebar mt-15 p-30 bg-grey border-radius-10">
                            <h5 className="section-title style-1 mb-30">Best sell</h5>
                            {/* Liste produits simples */}
                            <div className="single-post clearfix">
                                <div className="image">
                                    <img src="/assets/imgs/shop/thumbnail-3.jpg" alt="#" />
                                </div>
                                <div className="content pt-10">
                                    <h5><Link href="/shop/product-right">Chen Cardigan</Link></h5>
                                    <p className="price mb-0 mt-5">$99.50</p>
                                    <div className="product-rate">
                                        <div className="product-rating" style={{ width: "90%" }}></div>
                                    </div>
                                </div>
                            </div>
                            <div className="single-post clearfix">
                                <div className="image">
                                    <img src="/assets/imgs/shop/thumbnail-4.jpg" alt="#" />
                                </div>
                                <div className="content pt-10">
                                    <h6><Link href="/shop/product-right">Chen Sweater</Link></h6>
                                    <p className="price mb-0 mt-5">$89.50</p>
                                    <div className="product-rate">
                                        <div className="product-rating" style={{ width: "80%" }}></div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
            
            <div className="row mb-50 mt-50">
                <div className="col-lg-12">
                    <h3 className="mb-30">Your Products</h3>
                    <ProductGridFull />
                </div>
            </div>
        </div>
      </div>

      <Newsletter />
      <FeatureIcons />
    </main>
  );
}