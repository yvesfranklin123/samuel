import Link from "next/link";
import { MdPostAdd, MdSearch } from "react-icons/md";

// Données simulées pour les marques (évite de répéter le HTML 18 fois)
const brandsData = [
  { id: 1, name: "Cardinal", items: 398, img: "brand-1.jpg" },
  { id: 2, name: "BirdFly", items: 13, img: "brand-2.jpg" },
  { id: 3, name: "Cocorico", items: 13, img: "brand-3.jpg" },
  { id: 4, name: "Yogilist", items: 87, img: "brand-4.jpg" },
  { id: 5, name: "Acerie", items: 10, img: "brand-5.jpg" },
  { id: 6, name: "Shivakin", items: 398, img: "brand-6.jpg" },
  { id: 7, name: "Acera", items: 398, img: "brand-7.jpg" },
  { id: 8, name: "Lion electronics", items: 398, img: "brand-8.jpg" },
  { id: 9, name: "TwoHand", items: 398, img: "brand-9.jpg" },
  { id: 10, name: "Kiaomin", items: 398, img: "brand-10.jpg" },
  { id: 11, name: "Nokine", items: 398, img: "brand-11.jpg" },
  { id: 12, name: "Company name", items: 13, img: "brand-12.jpg" },
  { id: 13, name: "Company name", items: 398, img: "brand-13.jpg" },
  { id: 14, name: "Company name", items: 13, img: "brand-14.jpg" },
  { id: 15, name: "Company name", items: 398, img: "brand-15.jpg" },
  { id: 16, name: "Company name", items: 13, img: "brand-16.jpg" },
  { id: 17, name: "Company name", items: 13, img: "brand-17.jpg" },
  { id: 18, name: "Company name", items: 13, img: "brand-18.jpg" },
];

export default function BrandsPage() {
  return (
    <section className="content-main">
      <div className="content-header">
        <div>
          <h2 className="content-title card-title">Brand</h2>
          <p>Brand and vendor management</p>
        </div>
        <div>
          <Link href="#" className="btn btn-primary">
            <MdPostAdd className="text-muted material-icons md-post_add" style={{ verticalAlign: "middle", marginRight: "5px" }} />
            Add New Brand
          </Link>
        </div>
      </div>

      <div className="card mb-4">
        <header className="card-header">
          <div className="row gx-3">
            <div className="col-lg-4 mb-lg-0 mb-15 me-auto">
              <input type="text" placeholder="Search..." className="form-control" />
            </div>
            <div className="col-lg-2 col-6">
              <div className="custom_select">
                <select className="form-select select-nice">
                  <option defaultValue="">Categories</option>
                  <option>Technology</option>
                  <option>Fashion</option>
                  <option>Home Decor</option>
                  <option>Healthy</option>
                  <option>Travel</option>
                  <option>Auto-car</option>
                </select>
              </div>
            </div>
            <div className="col-lg-2 col-6">
              <input type="date" className="form-control" />
            </div>
          </div>
        </header>
        
        <div className="card-body">
          <div className="row gx-3">
            {brandsData.map((brand) => (
              <div className="col-xl-2 col-lg-3 col-md-4 col-6" key={brand.id}>
                <figure className="card border-1">
                  <div className="card-header bg-white text-center">
                    <img 
                        height="76" 
                        src={`/admin-assets/imgs/brands/${brand.img}`} 
                        className="img-fluid" 
                        alt="Logo" 
                    />
                  </div>
                  <figcaption className="card-body text-center">
                    <h6 className="card-title m-0">{brand.name}</h6>
                    <Link href="#"> {brand.items} items </Link>
                  </figcaption>
                </figure>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}