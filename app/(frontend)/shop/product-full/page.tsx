import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/elements/Breadcrumb";
import Newsletter from "@/components/home/Newsletter";
import FeatureIcons from "@/components/home/FeatureIcons";
import ProductImageSlider from "@/components/shop/ProductImageSlider";
import ProductDetails from "@/components/shop/ProductDetails";
import { ShopService } from "@/services/shop.service";

// Exemple d'ID statique pour la démo, en vrai il faudrait [id] dans l'URL
const DEMO_PRODUCT_ID = "1"; 

export const metadata: Metadata = {
  title: "Product Full Width",
  description: "Détails produit pleine largeur",
};

export default async function ShopProductFull() {
  
  // 1. Récupération Données Produit
  let product = null;
  let images: string[] = [];

  try {
    // On appelle le produit
    product = await ShopService.getProductById(DEMO_PRODUCT_ID);
    
    // 2. APPEL API IMAGES SPÉCIFIQUE (Si les images ne sont pas dans le produit)
    if (!product.imageUrls || product.imageUrls.length === 0) {
       const imgsData = await ShopService.getProductImages(DEMO_PRODUCT_ID);
       // Conversion selon le format de ton API
       images = Array.isArray(imgsData) ? imgsData.map((i: any) => i.url || i) : [];
    } else {
       images = product.imageUrls;
    }

  } catch (error) {
    console.error("Erreur chargement produit full", error);
  }

  if (!product) return <div className="container py-5">Produit introuvable</div>;

  return (
    <main className="main">
      <Breadcrumb parent="Boutique" sub={product.name} />

      <div className="container mb-30">
        <div className="row">
          <div className="col-xl-10 col-lg-12 m-auto">
            <div className="product-detail accordion-detail">
              
              <div className="row mb-50 mt-30">
                
                {/* Images */}
                <div className="col-md-6 col-sm-12 col-xs-12 mb-md-0 mb-sm-5">
                  <ProductImageSlider images={images} />
                </div>

                {/* Détails */}
                <div className="col-md-6 col-sm-12 col-xs-12">
                  <ProductDetails product={product} />
                </div>

              </div>

              {/* Description Bas */}
              <div className="product-info">
                 <h4 className="mb-15">Description</h4>
                 <div className="product-description" dangerouslySetInnerHTML={{ __html: product.description || "Aucune description." }}></div>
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