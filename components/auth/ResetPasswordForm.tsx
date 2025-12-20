'use client';

import { useState, FormEvent } from 'react';
import { AuthService } from '@/services/auth.service';
import { useRouter } from 'next/navigation';
import { FiEye, FiEyeOff } from 'react-icons/fi';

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
        display: 'flex',
        alignItems: 'center'
    }
};

export default function ResetPasswordForm() {
    const router = useRouter();
    const [email, setEmail] = useState(''); 
    const [newPassword, setNewPassword] = useState('');
    const [confirmPassword, setConfirmPassword] = useState('');
    const [error, setError] = useState('');
    const [isLoading, setIsLoading] = useState(false);
    const [showP, setShowP] = useState(false);

    const handleSubmit = async (e: FormEvent) => {
        e.preventDefault();
        setError('');

        if (newPassword !== confirmPassword) {
            setError('Les mots de passe ne correspondent pas.');
            return;
        }

        setIsLoading(true);
        try {
            await AuthService.resetPassword({ email: email, newPassword: newPassword });
            alert("Mot de passe modifié avec succès !");
            router.push('/login');
        } catch (err) {
            setError("Erreur lors de la réinitialisation. Vérifiez vos informations.");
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
                .breadcrumb-item a:hover {
                    color: ${styles.primaryColor} !important;
                }
                .breadcrumb-item.active {
                    color: ${styles.primaryColor} !important;
                    font-weight: 700;
                }
            `}</style>

            <div className="login_wrap widget-taber-content background-white" style={{ width: '100%', boxShadow: 'none' }}>
                <div className="padding_eight_all bg-white">
                    <h2 className="mb-30">Nouveau mot de passe</h2>
                    
                    {error && (
                        <div className="alert alert-danger mb-4" style={{ color: '#721c24', backgroundColor: '#f8d7da', padding: '10px', borderRadius: '5px' }}>
                            {error}
                        </div>
                    )}
                    
                    <form onSubmit={handleSubmit}>
                        <div className="form-group">
                            <input 
                                type="email" 
                                required 
                                placeholder="Confirmez votre adresse Email *" 
                                value={email} 
                                onChange={(e) => setEmail(e.target.value)} 
                                disabled={isLoading}
                            />
                        </div>

                        <div className="form-group" style={styles.passwordWrapper}>
                            <input 
                                required 
                                type={showP ? "text" : "password"} 
                                placeholder="Nouveau mot de passe *" 
                                value={newPassword} 
                                onChange={(e) => setNewPassword(e.target.value)} 
                                disabled={isLoading}
                                style={{ paddingRight: '45px' }} 
                            />
                            <button 
                                type="button" 
                                onClick={() => setShowP(!showP)} 
                                style={styles.eyeButton}
                                tabIndex={-1}
                            >
                                {showP ? <FiEyeOff size={20} /> : <FiEye size={20} />}
                            </button>
                        </div>

                        <div className="form-group">
                            <input 
                                required 
                                type="password" 
                                placeholder="Confirmez le nouveau mot de passe *" 
                                value={confirmPassword} 
                                onChange={(e) => setConfirmPassword(e.target.value)} 
                                disabled={isLoading}
                            />
                        </div>

                        <div className="form-group">
                            <button 
                                type="submit" 
                                className="btn btn-heading btn-block hover-up" 
                                style={{ backgroundColor: styles.primaryColor, color: '#fff', fontWeight: 'bold' }} 
                                disabled={isLoading}
                            >
                                {isLoading ? 'Mise à jour en cours...' : 'Mettre à jour le mot de passe'}
                            </button>
                        </div>
                    </form>
                </div>
            </div>
        </>
    );
}