'use client';

import Link from 'next/link';
import { useState, FormEvent, useEffect } from 'react';
import { AuthService } from '@/services/auth.service';
import { FiRefreshCw } from 'react-icons/fi';

const styles = { primaryColor: '#7A0019' };

export default function ForgotPasswordForm() {
    const [email, setEmail] = useState('');
    const [securityCodeInput, setSecurityCodeInput] = useState('');
    const [generatedCode, setGeneratedCode] = useState('');
    const [message, setMessage] = useState('');
    const [error, setError] = useState('');
    const [isLoading, setIsLoading] = useState(false);

    const generateCode = () => {
        setGeneratedCode(Math.floor(1000 + Math.random() * 9000).toString());
    };

    useEffect(() => { generateCode(); }, []);

    const handleSubmit = async (e: FormEvent) => {
        e.preventDefault();
        setError('');
        setMessage('');

        if (securityCodeInput !== generatedCode) {
            setError('Code de sécurité incorrect.');
            generateCode();
            return;
        }

        setIsLoading(true);
        try {
            await AuthService.getUserByEmail(email);
            setMessage("Si ce compte existe, un email de récupération sera envoyé.");
        } catch (err) {
            setError("Une erreur est survenue ou l'utilisateur n'existe pas.");
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <>
            {/* STYLE POUR ALIGNER LE FIL D'ARIANE (BREADCRUMB) */}
            <style jsx global>{`
                .page-header.breadcrumb-wrap {
                    padding: 20px 0 !important;
                    background-color: #f7f8f9;
                    border-bottom: 1px solid #ececec;
                    margin-bottom: 30px;
                }
                .breadcrumb {
                    display: flex !important;
                    align-items: center !important;
                    list-style: none !important;
                    margin: 0 !important;
                    padding: 0 !important;
                }
                .breadcrumb-item {
                    display: flex !important;
                    align-items: center;
                    font-size: 14px;
                }
                .breadcrumb-item + .breadcrumb-item::before {
                    content: "›" !important;
                    padding: 0 10px !important;
                    color: #adadad;
                    font-size: 18px;
                }
                .breadcrumb-item a {
                    color: #253D4E !important;
                    text-decoration: none;
                    font-weight: 600;
                }
                .breadcrumb-item.active {
                    color: ${styles.primaryColor} !important;
                    font-weight: 700;
                }
            `}</style>

            <div className="login_wrap widget-taber-content background-white" style={{ width: '100%', boxShadow: 'none' }}>
                <div className="padding_eight_all bg-white">
                    <div className="heading_s1">
                        <img className="border-radius-15" src="/assets/imgs/page/forgot_password.svg" alt="" style={{ width: '80px', marginBottom: '20px' }} />
                        <h2 className="mb-15">Mot de passe oublié ?</h2>
                        <p className="mb-30">Pas d'inquiétude ! Entrez votre email ou nom d'utilisateur pour recevoir un nouveau mot de passe.</p>
                    </div>

                    {error && <div className="alert alert-danger mb-4" style={{ color: '#721c24', backgroundColor: '#f8d7da', padding: '10px', borderRadius: '5px' }}>{error}</div>}
                    {message && <div className="alert alert-success mb-4" style={{ backgroundColor: '#d4edda', color: '#155724', padding: '10px', borderRadius: '5px' }}>{message}</div>}

                    <form onSubmit={handleSubmit}>
                        <div className="form-group">
                            <input type="email" required placeholder="Votre Email *" value={email} onChange={(e) => setEmail(e.target.value)} disabled={isLoading} />
                        </div>

                        <div className="login_footer form-group">
                            <div className="chek-form">
                                <input type="text" required placeholder="Entrez le code ->" value={securityCodeInput} onChange={(e) => setSecurityCodeInput(e.target.value)} disabled={isLoading} />
                            </div>
                            <div className="security-code" style={{ display: 'flex', alignItems: 'center', gap: '8px', background: '#f5f5f5', padding: '5px 10px', borderRadius: '5px' }}>
                                <b className="text-new">{generatedCode}</b>
                                <button type="button" onClick={generateCode} style={{ background: 'none', border: 'none', cursor: 'pointer' }} title="Changer le code">
                                    <FiRefreshCw />
                                </button>
                            </div>
                        </div>

                        <div className="form-group">
                            <button type="submit" className="btn btn-heading btn-block hover-up" style={{ backgroundColor: styles.primaryColor, color: '#fff', fontWeight: 'bold' }} disabled={isLoading}>
                                {isLoading ? 'Traitement...' : 'Réinitialiser le mot de passe'}
                            </button>
                        </div>
                    </form>
                </div>
            </div>
        </>
    );
}