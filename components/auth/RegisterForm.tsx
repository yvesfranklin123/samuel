'use client';

import Link from 'next/link';
import { useState, FormEvent, useEffect } from 'react'; // Ajout de useEffect
import { useRouter } from 'next/navigation';
import { AuthService } from '@/services/auth.service';
import { useAuth } from '@/contexts/AuthContext';
import { CreateUserDto } from '@/types/api';
import { FiEye, FiEyeOff, FiRefreshCw } from 'react-icons/fi'; // Ajout icône Refresh

// Styles spécifiques au formulaire uniquement (couleurs, inputs)
const styles = {
    primaryColor: '#7A0019', 
    formControl: {
        height: '45px',
        width: '100%',
    },
    passwordWrapper: {
        position: 'relative' as const,
    },
    eyeButton: {
        position: 'absolute' as const,
        right: '15px',
        top: '50%',
        transform: 'translateY(-50%)',
        background: 'none',
        border: 'none',
        cursor: 'pointer',
        color: '#666',
        padding: '0',
        zIndex: 10,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        height: '100%',
    }
};

export default function RegisterForm() {
    const router = useRouter();
    const { login } = useAuth();

    // --- ÉTATS ---
    const [username, setUsername] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [confirmPassword, setConfirmPassword] = useState('');
    const [phoneNumber, setPhoneNumber] = useState('');
    const [gender, setGender] = useState('M');
    const [dateOfBirth, setDateOfBirth] = useState(''); 
    
    // --- GESTION DU CODE DE SÉCURITÉ ---
    const [securityCodeInput, setSecurityCodeInput] = useState(''); // Ce que l'utilisateur tape
    const [generatedCode, setGeneratedCode] = useState('');       // Le vrai code aléatoire (ex: "4921")
    
    const [termsAccepted, setTermsAccepted] = useState(false);

    // UX
    const [error, setError] = useState('');
    const [isLoading, setIsLoading] = useState(false);
    const [showPassword, setShowPassword] = useState(false);
    const [showConfirmPassword, setShowConfirmPassword] = useState(false);

    // --- FONCTION : GÉNÉRER UN CODE ALÉATOIRE (4 CHIFFRES) ---
    const generateCode = () => {
        // Math.random() donne 0.123... * 9000 = 1107... + 1000 = 2107.
        // Cela garantit toujours un nombre entre 1000 et 9999.
        const code = Math.floor(1000 + Math.random() * 9000).toString();
        setGeneratedCode(code);
    };

    // Lancer la génération une fois au chargement du composant
    useEffect(() => {
        generateCode();
    }, []);

    const handleSubmit = async (e: FormEvent) => {
        e.preventDefault();
        setError('');
        setIsLoading(true);

        // Validation : Comparer ce que l'utilisateur a tapé avec le code généré
        if (securityCodeInput !== generatedCode) {
            setError('Invalid security code. Please try again.');
            setIsLoading(false);
            generateCode(); // On change le code pour éviter le spam
            setSecurityCodeInput(''); // On vide le champ
            return;
        }

        if (password !== confirmPassword) {
            setError('Passwords do not match.');
            setIsLoading(false);
            return;
        }
        if (!termsAccepted) {
            setError('You must agree to the Terms & Policy.');
            setIsLoading(false);
            return;
        }
        if (!dateOfBirth) {
            setError('Please select your date of birth.');
            setIsLoading(false);
            return;
        }

        try {
            const isoDate = new Date(dateOfBirth).toISOString();
            const userData: CreateUserDto = {
                firstName: username,
                lastName: username || "User", 
                email: email,
                password: password,
                preferredLanguage: 'fr',
                consentPrivacyPolicy: termsAccepted,
                phoneNumber: phoneNumber, 
                gender: gender, 
                dateOfBirth: isoDate,
                profilePicture: null
            };

            await AuthService.register(userData);
            await login({ userName: email, password: password });
            router.push('/');

        } catch (err: unknown) {
            console.error("Registration Error:", err);
            // ... (votre gestion d'erreur habituelle) ...
            setError('Une erreur est survenue.'); 
            generateCode(); // On régénère le code en cas d'erreur aussi
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <div className="login_wrap widget-taber-content background-white" style={{ width: '100%', boxShadow: 'none', padding: 0 }}>
            <div className="padding_eight_all bg-white">
                <div className="heading_s1">
                    <h1 className="mb-5">Create an Account</h1>
                    <p className="mb-30">Already have an account? <Link href="/login" style={{ color: styles.primaryColor, fontWeight: 'bold' }}>Login</Link></p>
                </div>

                {error && (
                    <div className="alert alert-danger mb-4" role="alert" style={{ color: '#721c24', backgroundColor: '#f8d7da', padding: '10px', borderRadius: '5px' }}>
                        {error}
                    </div>
                )}

                <form method="post" onSubmit={handleSubmit}>
                    {/* Username */}
                    <div className="form-group">
                        <label htmlFor="username" className="sr-only">Username</label> 
                        <input id="username" type="text" required name="username" placeholder="Username" value={username} onChange={(e) => setUsername(e.target.value)} disabled={isLoading} />
                    </div>

                    {/* Email */}
                    <div className="form-group">
                        <label htmlFor="email" className="sr-only">Email</label>
                        <input id="email" type="email" required name="email" placeholder="Email" value={email} onChange={(e) => setEmail(e.target.value)} disabled={isLoading} />
                    </div>

                    {/* Phone Number */}
                    <div className="form-group">
                        <label htmlFor="phone" className="sr-only">Phone Number</label>
                        <input id="phone" type="tel" required name="phone" placeholder="Phone Number" value={phoneNumber} onChange={(e) => setPhoneNumber(e.target.value)} disabled={isLoading} />
                    </div>

                    {/* Gender & Date of Birth */}
                    <div className="form-group" style={{ display: 'flex', gap: '15px' }}>
                        <div style={{ flex: 1 }}>
                            <label htmlFor="gender" className="sr-only">Gender</label>
                            <select id="gender" className="form-control" value={gender} onChange={(e) => setGender(e.target.value)} disabled={isLoading} style={styles.formControl} aria-label="Select Gender">
                                <option value="M">Male</option>
                                <option value="F">Female</option>
                                <option value="O">Other</option>
                            </select>
                        </div>
                        <div style={{ flex: 1 }}>
                            <label htmlFor="dob" className="sr-only">Date of Birth</label>
                            <input id="dob" type="date" required name="dob" value={dateOfBirth} onChange={(e) => setDateOfBirth(e.target.value)} disabled={isLoading} style={styles.formControl} aria-label="Date of Birth" />
                        </div>
                    </div>

                    {/* Password with Eye Toggle */}
                    <div className="form-group" style={styles.passwordWrapper}>
                        <label htmlFor="password" className="sr-only">Password</label>
                        <input id="password" required type={showPassword ? "text" : "password"} name="password" placeholder="Password" value={password} onChange={(e) => setPassword(e.target.value)} disabled={isLoading} style={{ paddingRight: '45px' }} />
                        <button type="button" onClick={() => setShowPassword(!showPassword)} style={styles.eyeButton} aria-label={showPassword ? "Hide password" : "Show password"}>
                            {showPassword ? <FiEyeOff size={20} /> : <FiEye size={20} />}
                        </button>
                    </div>

                    {/* Confirm Password with Eye Toggle */}
                    <div className="form-group" style={styles.passwordWrapper}>
                        <label htmlFor="confirmPassword" className="sr-only">Confirm Password</label>
                        <input id="confirmPassword" required type={showConfirmPassword ? "text" : "password"} name="password_confirmation" placeholder="Confirm password" value={confirmPassword} onChange={(e) => setConfirmPassword(e.target.value)} disabled={isLoading} style={{ paddingRight: '45px' }} />
                        <button type="button" onClick={() => setShowConfirmPassword(!showConfirmPassword)} style={styles.eyeButton} aria-label={showConfirmPassword ? "Hide confirm password" : "Show confirm password"}>
                            {showConfirmPassword ? <FiEyeOff size={20} /> : <FiEye size={20} />}
                        </button>
                    </div>
                    
                    {/* Security Code */}
                    <div className="login_footer form-group">
                        <div className="chek-form">
                            <label htmlFor="securityCode" className="sr-only">Security Code</label>
                            <input 
                                id="securityCode" 
                                type="text" 
                                required 
                                name="securityCode" 
                                placeholder="Enter code ->" // Indique à l'utilisateur de regarder à droite
                                value={securityCodeInput} 
                                onChange={(e) => setSecurityCodeInput(e.target.value)} 
                                disabled={isLoading} 
                            />
                        </div>
                        
                        {/* Affichage des chiffres aléatoires + Bouton Refresh */}
                        <div className="security-code" style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                            {generatedCode.split('').map((digit, index) => (
                                <b key={index} className={`text-${index % 2 === 0 ? 'new' : 'hot'}`}>{digit}</b>
                            ))}
                            
                            {/* Petit bouton pour changer le code si illisible */}
                            <button 
                                type="button" 
                                onClick={generateCode} 
                                style={{ background: 'none', border: 'none', cursor: 'pointer', color: '#666', padding: '0 5px' }} 
                                title="Refresh Code"
                            >
                                <FiRefreshCw />
                            </button>
                        </div>
                    </div>

                    {/* Terms */}
                    <div className="login_footer form-group mb-50">
                        <div className="chek-form">
                            <div className="custome-checkbox">
                                <input className="form-check-input" type="checkbox" name="checkbox" id="exampleCheckbox12" checked={termsAccepted} onChange={(e) => setTermsAccepted(e.target.checked)} disabled={isLoading} />
                                <label className="form-check-label" htmlFor="exampleCheckbox12"><span>I agree to terms &amp; Policy.</span></label>
                            </div>
                        </div>
                        <Link href="/privacy-policy" style={{ color: styles.primaryColor }}><i className="fi-rs-book-alt mr-5 text-muted"></i>Learn more</Link>
                    </div>

                    {/* Submit */}
                    <div className="form-group mb-30">
                        <button type="submit" className="btn btn-fill-out btn-block hover-up font-weight-bold" name="login" disabled={isLoading} style={{ opacity: isLoading ? 0.7 : 1, backgroundColor: styles.primaryColor, borderColor: styles.primaryColor, color: '#fff' }}>
                            {isLoading ? 'Creating Account...' : 'Submit & Register'}
                        </button>
                    </div>
                    
                    <p className="font-xs text-muted"><strong>Note:</strong> Your personal data will be used to support your experience throughout this website, to manage access to your account, and for other purposes described in our privacy policy</p>
                </form>
            </div>
        </div>
    );
}