import Link from "next/link";
import Image from "next/image";
import InvoiceTable from "@/components/shop/InvoiceTable";
import { IoHomeOutline, IoPrintOutline, IoDownloadOutline } from "react-icons/io5";

export default function Invoice6() {
  return (
    <div className="invoice invoice-content invoice-6">
      <div className="back-top-home hover-up mt-30 ml-30">
        <Link href="/" className="hover-up"><IoHomeOutline className="mr-5" /> Homepage</Link>
      </div>
      <div className="container">
        <div className="row">
          <div className="col-lg-12">
            <div className="invoice-inner">
              <div className="invoice-info" id="invoice_wrapper">
                <div className="invoice-header">
                    <div className="invoice-icon">
                        <img src="/assets/imgs/theme/icons/icon-invoice.svg" className="img-fluid" alt="" />
                    </div>
                    <div className="row align-items-center">
                        <div className="col-md-6">
                            <div className="logo">
                                <Link href="/" className="mr-20"><Image src="/assets/imgs/theme/logo.svg" alt="logo" width={150} height={40} /></Link>
                            </div>
                        </div>
                        <div className="col-md-6 text-end">
                            <h2 className="mb-0">INVOICE</h2>
                        </div>
                    </div>
                    <div className="row align-items-center">
                        <div className="col-md-6">
                            <div className="text">
                                205 North, Suite 810, Chicago, USA<br />
                                <abbr title="Phone">Phone:</abbr> (+123) 456-7890<br />
                            </div>
                        </div>
                        <div className="col-md-6 text-end">
                            <strong className="text-brand">Webz Poland</strong> <br />
                            Madalinskiego 871-101 Szczecin, Poland<br/>
                            <abbr title="Email">Email: </abbr>nfo@webz.com.pl
                        </div>
                    </div>
                    <div className="row mt-20">
                        <div className="col-12">
                            <div className="hr mb-10"></div>
                        </div>
                        <div className="col-lg-4">
                            <strong className="text-brand"> Invoice No:</strong> 789654
                        </div>
                        <div className="col-lg-4">
                            <strong className="text-brand"> Issue Date:</strong> 20 April, 2025
                        </div>
                        <div className="col-lg-4">
                            <strong className="text-brand"> Payment Method:</strong> Credit Card
                        </div>
                        <div className="col-12">
                            <div className="hr mt-10"></div>
                        </div>
                    </div>
                </div>
                <div className="invoice-center">
                  <InvoiceTable />
                </div>
                <div className="invoice-bottom pb-80">
                    <div className="row">
                        <div className="col-md-6">
                            <h6 className="mb-15">Invoice Infor</h6>
                            <p className="font-sm">
                                <strong>Issue date:</strong> 20 march, 2025<br />
                                <strong>Invoice To:</strong> NestMart Inc<br />
                                <strong>Swift Code:</strong> BFTV VNVXS
                            </p>
                        </div>
                        <div className="col-md-6 text-end">
                            <h6 className="mb-15">Total Amount</h6>
                            <h3 className="mt-0 mb-0 text-brand">$1795.99</h3>
                            <p className="mb-0 text-muted">Taxes Included</p>
                        </div>
                    </div>
                    <div className="row text-center">
                        <div className="col-12">
                            <div className="hr mt-30 mb-30"></div>
                            <p className="mb-0 text-muted"><strong>Note:</strong>This is computer generated receipt and does not require physical signature.</p>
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