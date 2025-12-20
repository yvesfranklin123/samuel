'use client';
import AdminSidebar from "@/components/panel-admin/AdminSidebar";
import AdminHeader from "@/components/panel-admin/AdminHeader";

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <> 
        {/* PAS DE HTML NI BODY ICI car ils sont déjà dans le parent */}
        
        <div className="screen-overlay"></div>
        
        <AdminSidebar />
        
        <main className="main-wrap">
            <AdminHeader />
            
            {children}
            
            <footer className="main-footer font-xs">
                <div className="row pb-30 pt-15">
                    <div className="col-sm-6">
                        {new Date().getFullYear()} &copy; Nest - HTML Ecommerce Template .
                    </div>
                    <div className="col-sm-6">
                        <div className="text-sm-end">All rights reserved</div>
                    </div>
                </div>
            </footer>
        </main>
    </>
  );
}