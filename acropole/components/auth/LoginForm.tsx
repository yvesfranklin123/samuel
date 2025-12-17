'use client';
import Link from 'next/link';
import { useState } from 'react';

export default function LoginForm() {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [code, setCode] = useState('');

    return (
        <div className="login_wrap widget-taber-content background-white">
            <div className="padding_eight_all bg-white">
                <div className="heading_s1">
                    <h1 className="mb-5">Login</h1>
                    <p className="mb-30">Don't have an account? <Link href="/register">Create here</Link></p>
                </div>
                <form method="post" onSubmit={(e) => e.preventDefault()}>
                    {/* Email */}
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
                    
                    {/* Password */}
                    <div className="form-group">
                        <input 
                            required 
                            type="password" 
                            name="password" 
                            placeholder="Your password *" 
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                        />
                    </div>

                    {/* Security Code */}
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

                    {/* Remember me & Forgot Password */}
                    <div className="login_footer form-group mb-50">
                        <div className="chek-form">
                            <div className="custome-checkbox">
                                <input className="form-check-input" type="checkbox" name="checkbox" id="exampleCheckbox1" value="" />
                                <label className="form-check-label" htmlFor="exampleCheckbox1"><span>Remember me</span></label>
                            </div>
                        </div>
                        <Link className="text-muted" href="/forgot-password">Forgot password?</Link>
                    </div>

                    {/* Submit Button */}
                    <div className="form-group">
                        <button type="submit" className="btn btn-heading btn-block hover-up" name="login">Log in</button>
                    </div>
                </form>
            </div>
        </div>
    );
}