import type { Metadata } from "next";
import Image from "next/image";
import Breadcrumb from "@/components/elements/Breadcrumb";
import Newsletter from "@/components/home/Newsletter";
import ResetPasswordForm from "@/components/auth/ResetPasswordForm";
import FeatureIcons from "@/components/home/FeatureIcons";

export const metadata: Metadata = {
  title: "Nest - Reset Password",
  description: "Set a new password for your account",
};

export default function ResetPassword() {
  return (
    <main className="main pages">
      {/* 1. Breadcrumb */}
      <Breadcrumb parent="Pages" sub="My Account" />

      <div className="page-content pt-150 pb-150">
        <div className="container">
            <div className="row">
                <div className="col-xl-6 col-lg-8 col-md-12 m-auto">
                    <div className="row">
                        
                        {/* En-tête de section (Image + Titre) */}
                        <div className="heading_s1">
                            <Image 
                                src="/assets/imgs/page/reset_password.svg" 
                                alt="reset password illustration" 
                                width={100} 
                                height={100}
                                className="border-radius-15"
                                style={{ width: 'auto', height: 'auto' }} 
                            />
                            <h2 className="mb-15 mt-15">Set new password</h2>
                            <p className="mb-30">Please create a new password that you don’t use on any other site.</p>
                        </div>

                        {/* Colonne Gauche : Formulaire */}
                        <div className="col-lg-6 col-md-8">
                            <ResetPasswordForm />
                        </div>

                        {/* Colonne Droite : Instructions de sécurité */}
                        <div className="col-lg-6 pl-50">
                            <h6 className="mb-15">Password must:</h6>
                            <p>Be between 9 and 64 characters</p>
                            <p>Include at least two of the following:</p>
                            <ol className="list-insider">
                                <li>An uppercase character</li>
                                <li>A lowercase character</li>
                                <li>A number</li>
                                <li>A special character</li>
                            </ol>
                        </div>

                    </div>
                </div>
            </div>
        </div>
      </div>

      <Newsletter />
      <FeatureIcons />
    </main>
  );
}