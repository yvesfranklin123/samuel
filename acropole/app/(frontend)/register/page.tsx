import type { Metadata } from "next";
import Breadcrumb from "@/components/elements/Breadcrumb";
import Newsletter from "@/components/home/Newsletter";
import RegisterForm from "@/components/auth/RegisterForm";
import SocialLogin from "@/components/auth/SocialLogin";
import FeatureIcons from "@/components/home/FeatureIcons";

export const metadata: Metadata = {
  title: "Nest - Register",
  description: "Create an account",
};

export default function Register() {
  return (
    <main className="main pages">
      {/* 1. Breadcrumb */}
      <Breadcrumb parent="Pages" sub="My Account" />

      <div className="page-content pt-150 pb-150">
        <div className="container">
            <div className="row">
                <div className="col-xl-8 col-lg-10 col-md-12 m-auto">
                    <div className="row">
                        
                        {/* Colonne Gauche : Formulaire */}
                        <div className="col-lg-6 col-md-8">
                            <RegisterForm />
                        </div>

                        {/* Colonne Droite : Social Login (Masqué sur mobile) */}
                        <div className="col-lg-6 pr-30 d-none d-lg-block">
                            <SocialLogin />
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