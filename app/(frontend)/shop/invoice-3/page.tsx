import Link from "next/link";
import Image from "next/image";
import InvoiceTable from "@/components/shop/InvoiceTable";
import { IoHomeOutline, IoPrintOutline, IoDownloadOutline } from "react-icons/io5";

export default function Invoice3() {
  return (
    <div className="invoice invoice-content invoice-3">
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
                            <div className="invoice-name">
                                <div className="logo">
                                    <Link href="/"><Image src="/assets/imgs/theme/logo-light.svg" alt="logo" width={150} height={40} /></Link>
                                </div>
                            </div>
                        </div>
                        <div className="col-sm-6 text-end">
                            <div className="invoice-numb">
                                <h4 className="invoice-header-1 mb-10 mt-20">Invoice No: <span className="text-heading">#1970191</span></h4>
                                <h6>Invoice Date: <span className="text-heading">30 Nov 2025</span></h6>
                            </div>
                        </div>
                    </div>
                </div>
                <div className="invoice-top">
                    <div className="row">
                        <div className="col-lg-4 col-md-6">
                            <div className="invoice-number">
                                <h4 className="invoice-title-1 mb-10">Invoice To</h4>
                                <p className="invoice-addr-1">
                                    <strong>NestMart Inc</strong> <br />
                                    205 North Michigan Avenue, Suite 810<br/>
                                    Chicago, 60601, USA<br/>
                                    <abbr title="Phone">Phone:</abbr> (+123) 456-7890<br/>
                                    <abbr title="Email">Email: </abbr>contact@nestmart.com<br/>
                                </p>
                            </div>
                        </div>
                        <div className="col-lg-4 col-md-6">
                            <div className="invoice-number">
                                <h4 className="invoice-title-1 mb-10">Bill To</h4>
                                <p className="invoice-addr-1">
                                    <strong>Webz Poland</strong> <br />
                                    Madalinskiego 8<br/>
                                    71-101 Szczecin, Poland<br/>
                                    <abbr title="Phone">Phone:</abbr> +48 444 666 3333<br/>
                                    <abbr title="Email">Email: </abbr>nfo@webz.com.pl<br/>
                                </p>
                            </div>
                        </div>
                        <div className="col-lg-4 col-md-6">
                            <div className="invoice-number">
                                <h4 className="invoice-title-1 mb-10">Overview</h4>
                                <p className="invoice-addr-1">
                                    <strong>Invoice Data:</strong> Aug 27, 2025 <br />
                                    <strong>Due Data:</strong> Aug 27, 2025<br />
                                    <strong>Payment Method:</strong> Payoneer<br />
                                    <strong>Status:</strong> <span className="text-brand">Completed</span>
                                </p>
                            </div>
                        </div>
                    </div>
                </div>
                <div className="invoice-center">
                  <InvoiceTable />
                </div>
                <div className="invoice-bottom">
                    <div className="row">
                        <div className="col-sm-6">
                            <div>
                                <h3 className="invoice-title-1">Important Note</h3>
                                <ul className="important-notes-list-1">
                                    <li>All amounts shown on this invoice are in US dollars</li>
                                    <li>finance charge of 1.5% will be made on unpaid balances after 30 days.</li>
                                    <li>Once order done, money can&apos;t refund</li>
                                </ul>
                            </div>
                        </div>
                        <div className="col-sm-6 col-offsite">
                            <div className="text-end">
                                <p className="mb-0 text-13">Thank you for your business</p>
                                <p><strong>AliThemes JSC</strong></p>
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