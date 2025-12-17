'use client';
import { useState } from 'react';

export default function CheckoutBillingDetails() {
    const [createAccount, setCreateAccount] = useState(false);
    const [shipDifferent, setShipDifferent] = useState(false);

    return (
        <div className="row">
            <h4 className="mb-30">Billing Details</h4>
            <form method="post">
                <div className="row">
                    <div className="form-group col-lg-6">
                        <input type="text" required name="fname" placeholder="First name *" />
                    </div>
                    <div className="form-group col-lg-6">
                        <input type="text" required name="lname" placeholder="Last name *" />
                    </div>
                </div>
                <div className="row">
                    <div className="form-group col-lg-6">
                        <input type="text" name="billing_address" required placeholder="Address *" />
                    </div>
                    <div className="form-group col-lg-6">
                        <input type="text" name="billing_address2" required placeholder="Address line2" />
                    </div>
                </div>
                <div className="row shipping_calculator">
                    <div className="form-group col-lg-6">
                        <div className="custom_select">
                            <select className="form-control select-active">
                                <option value="">Select an option...</option>
                                <option value="AX">Aland Islands</option>
                                <option value="AF">Afghanistan</option>
                                <option value="AL">Albania</option>
                                {/* Ajouter d'autres options pays ici */}
                            </select>
                        </div>
                    </div>
                    <div className="form-group col-lg-6">
                        <input required type="text" name="city" placeholder="City / Town *" />
                    </div>
                </div>
                <div className="row">
                    <div className="form-group col-lg-6">
                        <input required type="text" name="zipcode" placeholder="Postcode / ZIP *" />
                    </div>
                    <div className="form-group col-lg-6">
                        <input required type="text" name="phone" placeholder="Phone *" />
                    </div>
                </div>
                <div className="row">
                    <div className="form-group col-lg-6">
                        <input required type="text" name="cname" placeholder="Company Name" />
                    </div>
                    <div className="form-group col-lg-6">
                        <input required type="text" name="email" placeholder="Email address *" />
                    </div>
                </div>
                
                <div className="form-group mb-30">
                    <textarea rows={5} placeholder="Additional information"></textarea>
                </div>

                {/* Create Account Checkbox */}
                <div className="form-group">
                    <div className="checkbox">
                        <div className="custome-checkbox">
                            <input 
                                className="form-check-input" 
                                type="checkbox" 
                                name="checkbox" 
                                id="createaccount" 
                                checked={createAccount}
                                onChange={() => setCreateAccount(!createAccount)}
                            />
                            <label className="form-check-label label_info" htmlFor="createaccount"><span>Create an account?</span></label>
                        </div>
                    </div>
                </div>
                {createAccount && (
                    <div className="form-group create-account">
                        <div className="row">
                            <div className="col-lg-6">
                                <input required type="password" placeholder="Password" name="password" />
                            </div>
                        </div>
                    </div>
                )}

                {/* Ship Different Checkbox */}
                <div className="ship_detail">
                    <div className="form-group">
                        <div className="chek-form">
                            <div className="custome-checkbox">
                                <input 
                                    className="form-check-input" 
                                    type="checkbox" 
                                    name="checkbox" 
                                    id="differentaddress" 
                                    checked={shipDifferent}
                                    onChange={() => setShipDifferent(!shipDifferent)}
                                />
                                <label className="form-check-label label_info" htmlFor="differentaddress"><span>Ship to a different address?</span></label>
                            </div>
                        </div>
                    </div>
                    {shipDifferent && (
                        <div className="different_address">
                            <div className="row">
                                <div className="form-group col-lg-6">
                                    <input type="text" required name="fname" placeholder="First name *" />
                                </div>
                                <div className="form-group col-lg-6">
                                    <input type="text" required name="lname" placeholder="Last name *" />
                                </div>
                            </div>
                            <div className="row shipping_calculator">
                                <div className="form-group col-lg-6">
                                    <input required type="text" name="cname" placeholder="Company Name" />
                                </div>
                                <div className="form-group col-lg-6">
                                    <div className="custom_select w-100">
                                        <select className="form-control select-active">
                                            <option value="">Select an option...</option>
                                            <option value="AX">Aland Islands</option>
                                            <option value="AF">Afghanistan</option>
                                        </select>
                                    </div>
                                </div>
                            </div>
                            {/* ... Autres champs shipping si nécessaire ... */}
                        </div>
                    )}
                </div>
            </form>
        </div>
    );
}