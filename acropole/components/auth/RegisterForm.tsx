'use client';
import Link from 'next/link';
import { useState } from 'react';

export default function RegisterForm() {
    const [username, setUsername] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [confirmPassword, setConfirmPassword] = useState('');
    const [securityCode, setSecurityCode] = useState('');
    const [role, setRole] = useState('customer'); // 'customer' ou 'vendor'

    return (
        <div className="login_wrap widget-taber-content background-white">
            <div className="padding_eight_all bg-white">
                <div className="heading_s1">
                    <h1 className="mb-5">Create an Account</h1>
                    <p className="mb-30">Already have an account? <Link href="/login">Login</Link></p>
                </div>
                <form method="post" onSubmit={(e) => e.preventDefault()}>
                    <div className="form-group">
                        <input 
                            type="text" 
                            required 
                            name="username" 
                            placeholder="Username" 
                            value={username}
                            onChange={(e) => setUsername(e.target.value)}
                        />
                    </div>
                    <div className="form-group">
                        <input 
                            type="email" 
                            required 
                            name="email" 
                            placeholder="Email" 
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                        />
                    </div>
                    <div className="form-group">
                        <input 
                            required 
                            type="password" 
                            name="password" 
                            placeholder="Password" 
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                        />
                    </div>
                    <div className="form-group">
                        <input 
                            required 
                            type="password" 
                            name="password" 
                            placeholder="Confirm password" 
                            value={confirmPassword}
                            onChange={(e) => setConfirmPassword(e.target.value)}
                        />
                    </div>
                    
                    {/* Code de sécurité */}
                    <div className="login_footer form-group">
                        <div className="chek-form">
                            <input 
                                type="text" 
                                required 
                                name="email" 
                                placeholder="Security code *" 
                                value={securityCode}
                                onChange={(e) => setSecurityCode(e.target.value)}
                            />
                        </div>
                        <span className="security-code">
                            <b className="text-new">8</b>
                            <b className="text-hot">6</b>
                            <b className="text-sale">7</b>
                            <b className="text-best">5</b>
                        </span>
                    </div>

                    {/* Choix du rôle */}
                    <div className="payment_option mb-50">
                        <div className="custome-radio">
                            <input 
                                className="form-check-input" 
                                required 
                                type="radio" 
                                name="payment_option" 
                                id="exampleRadios3" 
                                checked={role === 'customer'} 
                                onChange={() => setRole('customer')}
                            />
                            <label className="form-check-label" htmlFor="exampleRadios3">I am a customer</label>
                        </div>
                        <div className="custome-radio">
                            <input 
                                className="form-check-input" 
                                required 
                                type="radio" 
                                name="payment_option" 
                                id="exampleRadios4" 
                                checked={role === 'vendor'}
                                onChange={() => setRole('vendor')}
                            />
                            <label className="form-check-label" htmlFor="exampleRadios4">I am a vendor</label>
                        </div>
                    </div>

                    {/* Terms & Conditions */}
                    <div className="login_footer form-group mb-50">
                        <div className="chek-form">
                            <div className="custome-checkbox">
                                <input className="form-check-input" type="checkbox" name="checkbox" id="exampleCheckbox12" value="" />
                                <label className="form-check-label" htmlFor="exampleCheckbox12"><span>I agree to terms &amp; Policy.</span></label>
                            </div>
                        </div>
                        <Link href="/privacy-policy"><i className="fi-rs-book-alt mr-5 text-muted"></i>Learn more</Link>
                    </div>

                    <div className="form-group mb-30">
                        <button type="submit" className="btn btn-fill-out btn-block hover-up font-weight-bold" name="login">Submit &amp; Register</button>
                    </div>
                    <p className="font-xs text-muted"><strong>Note:</strong> Your personal data will be used to support your experience throughout this website, to manage access to your account, and for other purposes described in our privacy policy</p>
                </form>
            </div>
        </div>
    );
}