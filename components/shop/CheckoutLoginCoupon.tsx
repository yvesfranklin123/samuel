'use client';
import { useState } from 'react';
import { IoPersonOutline, IoPricetagOutline } from "react-icons/io5";

export default function CheckoutLoginCoupon() {
    const [isOpen, setIsOpen] = useState(false);

    return (
        <div className="row mb-50">
            <div className="col-lg-6 mb-sm-15 mb-lg-0 mb-md-3">
                <div className="toggle_info">
                    <span>
                        <IoPersonOutline className="mr-10" />
                        <span className="text-muted font-lg">Already have an account?</span> 
                        <a href="#!" className="collapsed font-lg ml-5" onClick={(e) => { e.preventDefault(); setIsOpen(!isOpen); }}>
                            Click here to login
                        </a>
                    </span>
                </div>
                
                {/* Formulaire Login (Toggle) */}
                {isOpen && (
                    <div className="panel-collapse login_form" style={{display: 'block'}}>
                        <div className="panel-body">
                            <p className="mb-30 font-sm">If you have shopped with us before, please enter your details below. If you are a new customer, please proceed to the Billing &amp; Shipping section.</p>
                            <form method="post">
                                <div className="form-group">
                                    <input type="text" name="email" placeholder="Username Or Email" />
                                </div>
                                <div className="form-group">
                                    <input type="password" name="password" placeholder="Password" />
                                </div>
                                <div className="login_footer form-group">
                                    <div className="chek-form">
                                        <div className="custome-checkbox">
                                            <input className="form-check-input" type="checkbox" name="checkbox" id="remember" />
                                            <label className="form-check-label" htmlFor="remember"><span>Remember me</span></label>
                                        </div>
                                    </div>
                                    <a href="#">Forgot password?</a>
                                </div>
                                <div className="form-group">
                                    <button className="btn btn-md" name="login">Log in</button>
                                </div>
                            </form>
                        </div>
                    </div>
                )}
            </div>

            <div className="col-lg-6">
                <form method="post" className="apply-coupon">
                    <input type="text" placeholder="Enter Coupon Code..." />
                    <button className="btn btn-md" name="login">Apply Coupon</button>
                </form>
            </div>
        </div>
    );
}