'use client';
import Link from 'next/link';

export default function SocialLogin() {
    return (
        <div className="card-login mt-115">
            <Link href="#" className="social-login facebook-login">
                <img src="/assets/imgs/theme/icons/logo-facebook.svg" alt="" />
                <span>Continue with Facebook</span>
            </Link>
            <Link href="#" className="social-login google-login">
                <img src="/assets/imgs/theme/icons/logo-google.svg" alt="" />
                <span>Continue with Google</span>
            </Link>
            <Link href="#" className="social-login apple-login">
                <img src="/assets/imgs/theme/icons/logo-apple.svg" alt="" />
                <span>Continue with Apple</span>
            </Link>
        </div>
    );
}