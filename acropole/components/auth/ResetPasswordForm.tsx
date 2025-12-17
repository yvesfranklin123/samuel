'use client';
import { useState } from 'react';

export default function ResetPasswordForm() {
    const [password, setPassword] = useState('');
    const [confirmPassword, setConfirmPassword] = useState('');

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        // Logique de soumission ici
        console.log("Password reset requested");
    };

    return (
        <div className="login_wrap widget-taber-content background-white">
            <div className="padding_eight_all bg-white">
                <form method="post" onSubmit={handleSubmit}>
                    <div className="form-group">
                        <input 
                            type="password" 
                            required 
                            name="password" 
                            placeholder="Password *" 
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                        />
                    </div>
                    <div className="form-group">
                        <input 
                            type="password" 
                            required 
                            name="confirmPassword" 
                            placeholder="Confirm you password *" 
                            value={confirmPassword}
                            onChange={(e) => setConfirmPassword(e.target.value)}
                        />
                    </div>
                    <div className="form-group">
                        <button type="submit" className="btn btn-heading btn-block hover-up" name="login">Reset password</button>
                    </div>
                </form>
            </div>
        </div>
    );
}