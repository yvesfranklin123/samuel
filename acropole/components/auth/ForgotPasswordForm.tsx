'use client';
import Link from 'next/link';
import { useState } from 'react';

export default function ForgotPasswordForm() {
    const [code, setCode] = useState('');
    const [email, setEmail] = useState('');

    return (
        <div className="login_wrap widget-taber-content background-white">
            <div className="padding_eight_all bg-white">
                <div className="heading_s1">
                    <img className="border-radius-15" src="/assets/imgs/page/forgot_password.svg" alt="" />
                    <h2 className="mb-15 mt-15">Forgot your password?</h2>
                    <p className="mb-30">Not to worry, we got you! Let’s get you a new password. Please enter your email address or your Username.</p>
                </div>
                <form method="post" onSubmit={(e) => e.preventDefault()}>
                    {/* Email Input */}
                    <div className="form-group">
                        <input 
                            type="text" 
                            required 
                            name="email" 
                            placeholder="Username or Email *" 
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                        />
                    </div>

                    {/* Security Code Input */}
                    <div className="login_footer form-group">
                        <div className="chek-form">
                            <input 
                                type="text" 
                                required 
                                name="code" 
                                placeholder="Security code *" 
                                value={code}
                                onChange={(e) => setCode(e.target.value)}
                            />
                        </div>
                        <span className="security-code">
                            <b className="text-new">8</b>
                            <b className="text-hot">6</b>
                            <b className="text-sale">7</b>
                            <b className="text-best">5</b>
                        </span>
                    </div>

                    {/* Checkbox & Link */}
                    <div className="login_footer form-group mb-50">
                        <div className="chek-form">
                            <div className="custome-checkbox">
                                <input className="form-check-input" type="checkbox" name="checkbox" id="exampleCheckbox1" value="" />
                                <label className="form-check-label" htmlFor="exampleCheckbox1"><span>I agree to terms & Policy.</span></label>
                            </div>
                        </div>
                        <Link className="text-muted" href="#">Learn more</Link>
                    </div>

                    {/* Submit Button */}
                    <div className="form-group">
                        <button type="submit" className="btn btn-heading btn-block hover-up" name="login">Reset password</button>
                    </div>
                </form>
            </div>
        </div>
    );
}