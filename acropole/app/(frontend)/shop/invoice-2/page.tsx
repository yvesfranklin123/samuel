import Link from "next/link";
import Image from "next/image";
import InvoiceTable from "@/components/shop/InvoiceTable";
import { IoHomeOutline, IoPrintOutline, IoDownloadOutline } from "react-icons/io5";

export default function Invoice2() {
  return (
    <div className="invoice invoice-content invoice-2">
      <div className="back-top-home hover-up mt-30 ml-30">
        <Link href="/" className="hover-up"><IoHomeOutline className="mr-5" /> Homepage</Link>
      </div>
      <div className="container">
        <div className="row">
          <div className="col-lg-12">
            <div className="invoice-inner">
              <div className="invoice-info" id="invoice_wrapper">
                <div className="invoice-header">
                    <div className="row">
                        <div className="col-sm-6">
                            <div className="invoice-numb">
                                <h4 className="invoice-header-1 mb-10 mt-20">Invoice No: <span className="text-brand">#1970191</span></h4>
                                <h6 className="">Date: 30 Nov 2025</h6>
                            </div>
                        </div>
                        <div className="col-sm-6">
                            <div className="invoice-name text-end">
                                <div className="logo">
                                    <Link href="/"><Image src="/assets/imgs/theme/logo.svg" alt="logo" width={150} height={40} /></Link>
                                    <p className="text-sm text-mutted">205 North Michigan Avenue, Suite 810 <br /> Chicago, 60601, USA</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
                <div className="invoice-top">
                    {/* Même structure top que Invoice 1 mais le CSS invoice-2 change le style */}
                    <div className="row">
                        <div className="col-lg-9 col-md-6">
                            <div className="invoice-number">
                                <h4 className="invoice-title-1 mb-10">Invoice To</h4>
                                <p className="invoice-addr-1">
                                    <strong>AliThemes Pty Ltd</strong> <br />
                                    contact@alithemes.com <br />
                                    PO Box 16122, Collins Street West, <br />Australia
                                </p>
                            </div>
                        </div>
                        <div className="col-lg-3 col-md-6">
                            <div className="invoice-number">
                                <h4 className="invoice-title-1 mb-10">Bill To</h4>
                                <p className="invoice-addr-1">
                                    <strong>NestMart Inc</strong> <br />
                                    billing@NestMart.com <br />
                                    205 North Michigan Avenue, <br />Suite 810 Chicago, 60601, USA
                                </p>
                            </div>
                        </div>
                    </div>
                </div>
                <div className="invoice-center">
                  <InvoiceTable />
                </div>
                <div className="invoice-bottom">
                    {/* Pied de page identique à invoice 1 */}
                    <div className="row">
                        <div className="col-sm-6">
                            <div>
                                <h3 className="invoice-title-1">Important Note</h3>
                                <ul className="important-notes-list-1">
                                    <li>All amounts shown on this invoice are in US dollars</li>
                                    <li>finance charge of 1.5% will be made on unpaid balances after 30 days.</li>
                                    <li>Once order done, money can&apos;t refund</li>
                                    <li>Delivery might delay due to some external dependency</li>
                                </ul>
                            </div>
                        </div>
                        <div className="col-sm-6 col-offsite">
                            <div className="text-end">
                                <p className="mb-0 text-13">Thank you for your business</p>
                                <p><strong>AliThemes JSC</strong></p>
                                <div className="mobile-social-icon mt-50 print-hide">
                                    <h6>Follow Us</h6>
                                    <a href="#"><img src="/assets/imgs/theme/icons/icon-facebook-white.svg" alt="" /></a>
                                    <a href="#"><img src="/assets/imgs/theme/icons/icon-twitter-white.svg" alt="" /></a>
                                    <a href="#"><img src="/assets/imgs/theme/icons/icon-instagram-white.svg" alt="" /></a>
                                    <a href="#"><img src="/assets/imgs/theme/icons/icon-pinterest-white.svg" alt="" /></a>
                                    <a href="#"><img src="/assets/imgs/theme/icons/icon-youtube-white.svg" alt="" /></a>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
              </div>
              <div className="invoice-btn-section clearfix d-print-none">
                <a href="#!" className="btn btn-lg btn-custom btn-print hover-up"> <IoPrintOutline className="mr-5"/> Print </a>
                <a id="invoice_download_btn" className="btn btn-lg btn-custom btn-download hover-up"> <IoDownloadOutline className="mr-5"/> Download </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}