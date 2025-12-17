'use client';

import Link from "next/link";
import { MdKeyboardReturn } from "react-icons/md";

export default function Error404Page() {
  return (
    <section className="content-main">
      <div className="row mt-60">
        <div className="col-sm-12">
          <div className="w-50 mx-auto text-center">
            {/* Assurez-vous que l'image est bien dans public/admin-assets/imgs/theme/ */}
            <img 
              src="/admin-assets/imgs/theme/404.png" 
              width="350" 
              alt="Page Not Found" 
              style={{ maxWidth: '100%', height: 'auto' }}
            />
            <h3 className="mt-40 mb-15">Oops! Page not found</h3>
            <p>
              It&apos;s looking like you may have taken a wrong turn. Don&apos;t worry... 
              it happens to the best of us. Here&apos;s a little tip that might help you get back on track.
            </p>
            <Link href="/panel-admin" className="btn btn-primary mt-4">
              <MdKeyboardReturn style={{ verticalAlign: 'middle', marginRight: '5px' }} /> 
              Back to main
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}