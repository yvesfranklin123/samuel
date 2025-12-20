'use client';

import Link from 'next/link';
import { useState, FormEvent, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/contexts/AuthContext';
import { FiEye, FiEyeOff, FiRefreshCw } from 'react-icons/fi';

const styles = {
    primaryColor: '#7A0019',
    passwordWrapper: { position: 'relative' as const },
    eyeButton: {
        position: 'absolute' as const,
        right: '15px',
        top: '50%',
        transform: 'translateY(-50%)',
        background: 'none',
        border: 'none',
        cursor: 'pointer',
        color: '#666',
        zIndex: 10,
        display: 'flex',
        alignItems: 'center'
    }
};

export default function LoginForm() {
    const { login } = useAuth();
    const router = useRouter();

    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [securityCodeInput, setSecurityCodeInput] = useState('');
    const [generatedCode, setGeneratedCode] = useState('');
    const [error, setError] = useState('');
    const [isLoading, setIsLoading] = useState(false);
    const [showPassword, setShowPassword] = useState(false);

    const generateCode = () => {
        setGeneratedCode(Math.floor(1000 + Math.random() * 9000).toString());
    };

    useEffect(() => { generateCode(); }, []);

    const handleSubmit = async (e: FormEvent) => {
        e.preventDefault();
        setError('');
        if (securityCodeInput !== generatedCode) {
            setError('Code de sécurité invalide.');
            generateCode();
            return;
        }
        setIsLoading(true);
        try {
            await login({ userName: email, password: password });
            router.push('/'); 
        } catch (err: any) {
            setError("Identifiants incorrects.");
            generateCode();
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <>
            {/* STYLE POUR ALIGNER LE FIL D'ARIANE (Accueil > Pages > Mon Compte) */}
            <style jsx global>{`
                .page-header.breadcrumb-wrap {
                    padding: 20px 0 !important;
                    background-color: #f7f8f9;
                    border-bottom: 1px solid #ececec;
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
                    font-weight: 600;
                }
                .breadcrumb-item.active {
                    color: ${styles.primaryColor} !important;
                    font-weight: 700;
                }
            `}</style>

            <div className="container-fluid p-0" style={{ minHeight: '100vh', display: 'flex' }}>
                <div className="row g-0 w-100">
                    
                    {/* --- COTÉ GAUCHE : IMAGE UNIQUE --- */}
                    <div className="col-lg-6 d-none d-lg-block" style={{ 
                        backgroundImage: 'url("/assets/imgs/page/login-1.png")', 
                        backgroundSize: 'cover', 
                        backgroundPosition: 'center',
                        minHeight: '100vh'
                    }}>
                        <div style={{ width: '100%', height: '100%', backgroundColor: 'rgba(0,0,0,0.05)' }}></div>
                    </div>

                    {/* --- COTÉ DROIT : FOND BLANC ET FORMULAIRE --- */}
                    <div className="col-lg-6 col-md-12 d-flex align-items-center justify-content-center bg-white">
                        <div className="login_wrap widget-taber-content p-30" style={{ 
                            width: '100%',
                            maxWidth: '450px',
                            boxShadow: 'none' 
                        }}>
                            <div className="padding_eight_all">
                                <div className="heading_s1">
                                    <h1 className="mb-5">Connexion</h1>
                                    <p className="mb-30">Pas encore de compte ? <Link href="/register" style={{ color: styles.primaryColor, fontWeight: 'bold' }}>Créer un compte</Link></p>
                                </div>

                                {error && (
                                    <div className="alert alert-danger mb-4" style={{ color: '#721c24', backgroundColor: '#f8d7da', padding: '10px', borderRadius: '5px' }}>
                                        {error}
                                    </div>
                                )}

                                <form onSubmit={handleSubmit}>
                                    <div className="form-group">
                                        <input type="text" required placeholder="Nom d'utilisateur ou Email *" value={email} onChange={(e) => setEmail(e.target.value)} disabled={isLoading} />
                                    </div>

                                    <div className="form-group" style={styles.passwordWrapper}>
                                        <input required type={showPassword ? "text" : "password"} placeholder="Mot de passe *" value={password} onChange={(e) => setPassword(e.target.value)} disabled={isLoading} style={{ paddingRight: '45px' }} />
                                        <button type="button" onClick={() => setShowPassword(!showPassword)} style={styles.eyeButton}>
                                            {showPassword ? <FiEyeOff size={20} /> : <FiEye size={20} />}
                                        </button>
                                    </div>

                                    <div className="login_footer form-group">
                                        <div className="chek-form">
                                            <input type="text" required placeholder="Code de sécurité *" value={securityCodeInput} onChange={(e) => setSecurityCodeInput(e.target.value)} disabled={isLoading} />
                                        </div>
                                        <div className="security-code" style={{ display: 'flex', alignItems: 'center', gap: '8px', background: '#f5f5f5', padding: '5px 10px', borderRadius: '5px' }}>
                                            {generatedCode.split('').map((digit, index) => (
                                                <b key={index} className={`text-${index % 2 === 0 ? 'new' : 'hot'}`}>{digit}</b>
                                            ))}
                                            <button type="button" onClick={generateCode} style={{ background: 'none', border: 'none', cursor: 'pointer' }}>
                                                <FiRefreshCw />
                                            </button>
                                        </div>
                                    </div>

                                    <div className="login_footer form-group mb-50">
                                        <div className="chek-form">
                                            <div className="custome-checkbox">
                                                <input className="form-check-input" type="checkbox" name="checkbox" id="rememberMe" />
                                                <label className="form-check-label" htmlFor="rememberMe"><span>Se souvenir de moi</span></label>
                                            </div>
                                        </div>
                                        <Link className="text-muted" href="/forgot-password">Mot de passe oublié ?</Link>
                                    </div>

                                    <div className="form-group">
                                        <button type="submit" className="btn btn-heading btn-block hover-up" disabled={isLoading} style={{ backgroundColor: styles.primaryColor, color: '#fff', height: '50px', fontWeight: 'bold' }}>
                                            {isLoading ? 'Chargement...' : 'Se connecter'}
                                        </button>
                                    </div>
                                </form>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </>
    );
}