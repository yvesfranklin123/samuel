import type { Metadata } from "next";
import Breadcrumb from "@/components/elements/Breadcrumb";
import Newsletter from "@/components/home/Newsletter";
import LoginForm from "@/components/auth/LoginForm";
import FeatureIcons from "@/components/home/FeatureIcons";

export const metadata: Metadata = {
  title: "Nest - Login",
  description: "Log in to your account",
};

export default function Login() {
  return (
    <main className="main pages">
      {/* 1. Fil d'Ariane (Comme dans le HTML original : Home > Pages > My Account) */}
      <Breadcrumb parent="Pages" sub="My Account" />

      <div className="page-content pt-150 pb-150">
        <div className="container">
            <div className="row">
                <div className="col-xl-8 col-lg-10 col-md-12 m-auto">
                    <div className="row">
                        
                        {/* Image d'illustration (Masquée sur mobile) */}
                        <div className="col-lg-6 pr-30 d-none d-lg-block">
                            <img className="border-radius-15" src="/assets/imgs/page/login-1.png" alt="login illustration" />
                        </div>

                        {/* Formulaire de connexion */}
                        <div className="col-lg-6 col-md-8">
                            <LoginForm />
                        </div>

                    </div>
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