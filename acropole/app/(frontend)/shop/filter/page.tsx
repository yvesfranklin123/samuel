import type { Metadata } from "next";
import Breadcrumb from "@/components/elements/Breadcrumb";
import Newsletter from "@/components/home/Newsletter";
import ShopFilters from "@/components/shop/ShopFilters";
import ProductCard from "@/components/products/ProductCard"; // Assurez-vous d'avoir ce composant ou créez-en un basique
import FeatureIcons from "@/components/home/FeatureIcons";

export const metadata: Metadata = {
  title: "Nest - Shop Filters",
  description: "Filter products by category, price, and more",
};

export default function ShopFilter() {
  // Liste fictive de produits pour l'exemple
  const products = [
    { id: 1, title: "Seeds of Change Organic Quinoa", img: "product-1-1.jpg", price: 28.85, oldPrice: 32.8, badge: "Hot", category: "Snack" },
    { id: 2, title: "All Natural Italian-Style Chicken", img: "product-2-1.jpg", price: 52.85, oldPrice: 55.8, badge: "Sale", category: "Hodo Foods" },
    { id: 3, title: "Angie’s Boomchickapop Sweet & Salty", img: "product-3-1.jpg", price: 48.85, oldPrice: 52.8, badge: "New", category: "Snack" },
    { id: 4, title: "Foster Farms Takeout Crispy Classic", img: "product-4-1.jpg", price: 17.85, oldPrice: 19.8, badge: "", category: "Vegetables" },
    { id: 5, title: "Blue Diamond Almonds Lightly Naturel", img: "product-5-1.jpg", price: 23.85, oldPrice: 25.8, badge: "-14%", category: "Pet Foods" },
    // ... ajoutez d'autres produits ...
  ];

  return (
    <main className="main">
      <Breadcrumb parent="Shop" sub="Filter" />

      <div className="container mb-30 mt-30">
        <div className="row">
            
            {/* Zone de filtres (Toggle) */}
            <ShopFilters />

            <div className="col-12">
                {/* Barre de tri et résultats */}
                <div className="shop-product-fillter">
                    <div className="totall-product">
                        <p>We found <strong className="text-brand">{products.length}</strong> items for you!</p>
                    </div>
                    <div className="sort-by-product-area">
                        <div className="sort-by-cover mr-10">
                            <div className="sort-by-product-wrap">
                                <div className="sort-by"><span><i className="fi-rs-apps"></i>Show:</span></div>
                                <div className="sort-by-dropdown-wrap"><span> 50 <i className="fi-rs-angle-small-down"></i></span></div>
                            </div>
                        </div>
                        <div className="sort-by-cover">
                            <div className="sort-by-product-wrap">
                                <div className="sort-by"><span><i className="fi-rs-apps-sort"></i>Sort by:</span></div>
                                <div className="sort-by-dropdown-wrap"><span> Featured <i className="fi-rs-angle-small-down"></i></span></div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Grille de produits */}
                <div className="row product-grid">
                    {products.map(product => (
                        <div className="col-lg-1-5 col-md-4 col-12 col-sm-6" key={product.id}>
                            <div className="product-cart-wrap mb-30">
                                <div className="product-img-action-wrap">
                                    <div className="product-img product-img-zoom">
                                        <a href={`/shop/product/${product.id}`}>
                                            <img className="default-img" src={`/assets/imgs/shop/${product.img}`} alt="" />
                                            <img className="hover-img" src={`/assets/imgs/shop/${product.img.replace('-1', '-2')}`} alt="" />
                                        </a>
                                    </div>
                                    {product.badge && (
                                        <div className="product-badges product-badges-position product-badges-mrg">
                                            <span className={product.badge.toLowerCase() === 'hot' ? 'hot' : 'sale'}>{product.badge}</span>
                                        </div>
                                    )}
                                </div>
                                <div className="product-content-wrap">
                                    <div className="product-category">
                                        <a href="#">{product.category}</a>
                                    </div>
                                    <h2><a href={`/shop/product/${product.id}`}>{product.title}</a></h2>
                                    <div className="product-rate-cover">
                                        <div className="product-rate d-inline-block">
                                            <div className="product-rating" style={{width: '90%'}}></div>
                                        </div>
                                        <span className="font-small ml-5 text-muted"> (4.0)</span>
                                    </div>
                                    <div className="product-card-bottom">
                                        <div className="product-price">
                                            <span>${product.price}</span>
                                            <span className="old-price">${product.oldPrice}</span>
                                        </div>
                                        <div className="add-cart">
                                            <a className="add" href="#"><i className="fi-rs-shopping-cart mr-5"></i>Add </a>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>

                {/* Pagination */}
                <div className="pagination-area mt-20 mb-20">
                    <nav aria-label="Page navigation example">
                        <ul className="pagination justify-content-start">
                            <li className="page-item"><a className="page-link" href="#"><i className="fi-rs-arrow-small-left"></i></a></li>
                            <li className="page-item"><a className="page-link" href="#">1</a></li>
                            <li className="page-item active"><a className="page-link" href="#">2</a></li>
                            <li className="page-item"><a className="page-link" href="#">3</a></li>
                            <li className="page-item"><a className="page-link" href="#"><i className="fi-rs-arrow-small-right"></i></a></li>
                        </ul>
                    </nav>
                </div>

            </div>
        </div>
      </div>

      <Newsletter />
      <FeatureIcons />
    </main>
  );
}