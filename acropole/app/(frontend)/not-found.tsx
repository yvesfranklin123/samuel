import Link from "next/link";
import Image from "next/image";
import { IoHome, IoSearch } from "react-icons/io5";

export default function NotFound() {
  return (
    <main className="main page-404">
      <div className="page-content pt-150 pb-150">
        <div className="container">
          <div className="row">
            <div className="col-xl-8 col-lg-10 col-md-12 m-auto text-center">
              <p className="mb-20">
                <Image 
                  src="/assets/imgs/page/page-404.png" 
                  alt="Page not found" 
                  width={300} 
                  height={150}
                  className="hover-up"
                  style={{ width: 'auto', height: 'auto' }}
                />
              </p>
              <h1 className="display-2 mb-30">Page Not Found</h1>
              <p className="font-lg text-grey-700 mb-30">
                The link you clicked may be broken or the page may have been removed.<br />
                visit the <Link href="/"> <span> Homepage</span></Link> or <Link href="/contact"><span>Contact us</span></Link> about the problem
              </p>
              <div className="search-form">
                <form action="#">
                  <input type="text" placeholder="Search…" />
                  <button type="submit"><IoSearch /></button>
                </form>
              </div>
              <Link href="/" className="btn btn-default submit-auto-width font-xs hover-up mt-30">
                <IoHome className="mr-5" /> Back To Home Page
              </Link>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}