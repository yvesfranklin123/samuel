import type { Metadata } from "next";
import { AdminProvider } from "@/components/panel-admin/AdminProvider";

export const metadata: Metadata = {
  title: "Nest - Admin Dashboard",
  description: "Admin panel for Nest Ecommerce",
};

export default function AdminRootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <head>
         {/* Chargement du CSS principal de l'admin */}
         <link href="/admin-assets/css/main.css" rel="stylesheet" type="text/css" />
         {/* Chargement des icônes Material Design */}
         <link href="https://fonts.googleapis.com/icon?family=Material+Icons+Round" rel="stylesheet" />
      </head>
      <body>
        {/* On englobe tout l'admin avec le Provider pour gérer le Dark Mode et le Menu */}
        <AdminProvider>
            {/* Ici, on rend simplement les enfants.
                - Si la route est /panel-admin/login -> ça rendra la page Login (sans sidebar)
                - Si la route est /panel-admin/dashboard -> ça rendra le layout du Dashboard (avec sidebar)
            */}
            {children}
        </AdminProvider>
      </body>
    </html>
  );
}