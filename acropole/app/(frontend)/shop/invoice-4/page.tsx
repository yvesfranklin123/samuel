import Link from "next/link";
import Image from "next/image";
import InvoiceTable from "@/components/shop/InvoiceTable";
import { IoHomeOutline, IoPrintOutline, IoDownloadOutline } from "react-icons/io5";

export default function Invoice4() {
  return (
    <div className="invoice invoice-content invoice-4">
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
                        <div className="col-lg-4 col-md-6">
                            <div className="logo">
                                <Link href="/"><Image src="/assets/imgs/theme/logo.svg" alt="logo" width={150} height={40} /></Link>
                            </div>
                            <p className="invoice-addr-1 mt-10">
                                <strong>Invoice Numb:</strong> <strong className="text-brand">#985632</strong> <br />
                                <strong>Invoice Data:</strong> Aug 27, 2025 <br />
                                <strong>Due Data:</strong> Aug 27, 2025
                            </p>
                        </div>
                        <div className="col-lg-4 col-md-6">
                            <div className="invoice-number">
                                <h4 className="invoice-title-1 mb-10">Invoice To</h4>
                                <p className="invoice-addr-1">
                                    <strong className="text-brand">NestMart Inc</strong> <br />
                                    205 North Michigan Avenue, Suite 810<br />
                                    Chicago, 60601, USA<br />
                                    <abbr title="Phone">Phone:</abbr> (+123) 456-7890<br />
                                    <abbr title="Email">Email: </abbr>contact@nestmart.com<br />
                                </p>
                            </div>
                        </div>
                        <div className="col-lg-4 col-md-6">
                            <div className="invoice-number">
                                <h4 className="invoice-title-1 mb-10">Bill To</h4>
                                <p className="invoice-addr-1">
                                    <strong className="text-brand">Webz Poland</strong> <br />
                                    Madalinskiego 8<br />
                                    71-101 Szczecin, Poland<br />
                                    <abbr title="Phone">Phone:</abbr> +48 444 666 3333<br />
                                    <abbr title="Email">Email: </abbr>nfo@webz.com.pl<br />
                                </p>
                            </div>
                        </div>
                    </div>
                </div>
                <div className="invoice-center">
                  <InvoiceTable />
                </div>
                <div className="invoice-bottom pb-80">
                    <div className="row">
                        <div className="col-md-6">
                            <h6 className="mb-15">Bank Transfer</h6>
                            <p className="font-sm">
                                <strong>Account Name:</strong> AliThemes<br />
                                <strong>Account Number:</strong> 01256398<br />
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
                        <p className="mb-0">
                            <strong>Note:</strong>This is computer generated receipt and does not require physical signature.
                        </p>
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