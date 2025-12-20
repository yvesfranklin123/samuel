import Link from "next/link";
import Image from "next/image";
import InvoiceTable from "@/components/shop/InvoiceTable";
import { IoHomeOutline, IoPrintOutline, IoDownloadOutline } from "react-icons/io5";

export default function Invoice5() {
  return (
    <div className="invoice invoice-content invoice-5">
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
                        <div className="col-md-6">
                            <div className="logo d-flex align-items-center">
                                <Link href="/" className="mr-20"><Image src="/assets/imgs/theme/favicon.svg" alt="logo" width={50} height={50} /></Link>
                                <div className="text">
                                    <strong className="text-brand">NestMart Inc</strong> <br />
                                    205 North, Suite 810, Chicago, USA
                                </div>
                            </div>
                        </div>
                        <div className="col-md-6 text-end">
                            <h2>INVOICE</h2>
                            <h6>ID Number: <span className="text-brand">98657</span></h6>
                        </div>
                    </div>
                </div>
                <div className="invoice-banner">
                    <img src="/assets/imgs/invoice/banner.png" alt="" style={{width:'100%', height:'auto'}} />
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
                        <div className="hr mt-30 mb-30"></div>
                        <p className="mb-0 text-muted"><strong>Note:</strong>This is computer generated receipt and does not require physical signature.</p>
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