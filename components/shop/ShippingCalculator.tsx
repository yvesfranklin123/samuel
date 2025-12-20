'use client';
import { IoPricetagOutline } from "react-icons/io5";

export default function ShippingCalculator() {
    return (
        <div className="row mt-50">
            <div className="col-lg-7">
                <div className="calculate-shiping p-40 border-radius-15 border">
                    <h4 className="mb-10">Calculate Shipping</h4>
                    <p className="mb-30"><span className="font-lg text-muted">Flat rate:</span><strong className="text-brand">5%</strong></p>
                    <form className="field_form shipping_calculator">
                        <div className="form-row">
                            <div className="form-group col-lg-12">
                                <div className="custom_select">
                                    <select className="form-control select-active w-100">
                                        <option value="">United Kingdom</option>
                                        <option value="AX">Aland Islands</option>
                                        <option value="AF">Afghanistan</option>
                                        {/* ... (liste complète des pays si nécessaire) ... */}
                                    </select>
                                </div>
                            </div>
                        </div>
                        <div className="form-row row">
                            <div className="form-group col-lg-6">
                                <input required placeholder="State / Country" name="name" type="text" />
                            </div>
                            <div className="form-group col-lg-6">
                                <input required placeholder="PostCode / ZIP" name="name" type="text" />
                            </div>
                        </div>
                    </form>
                </div>
            </div>
            <div className="col-lg-5">
                <div className="p-40">
                    <h4 className="mb-10">Apply Coupon</h4>
                    <p className="mb-30"><span className="font-lg text-muted">Using A Promo Code?</span></p>
                    <form action="#">
                        <div className="d-flex justify-content-between">
                            <input className="font-medium mr-15 coupon" name="Coupon" placeholder="Enter Your Coupon" />
                            <button className="btn"><IoPricetagOutline className="mr-10"/> Apply</button>
                        </div>
                    </form>
                </div>
            </div>
        </div>
    );
}