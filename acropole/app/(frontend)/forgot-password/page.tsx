import type { Metadata } from "next";
import Breadcrumb from "@/components/elements/Breadcrumb";
import Newsletter from "@/components/home/Newsletter";
import ForgotPasswordForm from "@/components/auth/ForgotPasswordForm";
import FeatureIcons from "@/components/home/FeatureIcons";

export const metadata: Metadata = {
  title: "Nest - Forgot Password",
  description: "Reset your password",
};

export default function ForgotPassword() {
  return (
    <main className="main pages">
      {/* 1. Breadcrumb (Identique au HTML original : Home > Pages > My Account) */}
      <Breadcrumb parent="Pages" sub="My Account" />

      <div className="page-content pt-150 pb-150">
        <div className="container">
            <div className="row">
                <div className="col-xl-4 col-lg-6 col-md-12 m-auto">
                    
                    {/* 2. Le Formulaire Centré */}
                    <ForgotPasswordForm />
                    
                </div>
            </div>
        </div>
      </div>

      {/* 3. Newsletter */}
      <Newsletter />
      <FeatureIcons />
    </main>
  );
}