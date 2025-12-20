'use client';

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { ShopService } from "@/services/shop.service";
import { getImageUrl } from "@/lib/product-helper";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Autoplay } from "swiper/modules";

export default function CategorySlider() {
    const router = useRouter();
    const [categories, setCategories] = useState<any[]>([]);

    useEffect(() => {
        const loadCats = async () => {
            try {
                const data = await ShopService.getCategories();
                setCategories(Array.isArray(data) ? data : []);
            } catch (e) { console.error(e); }
        };
        loadCats();
    }, []);

    const handleClick = (id: number) => {
        router.push(`/shop/grid-right?categoryId=${id}`);
    };

    return (
        <>
            <Swiper
                slidesPerView={6}
                spaceBetween={20}
                autoplay={{ delay: 3000 }}
                modules={[Navigation, Autoplay]}
                className="custom-class"
                breakpoints={{
                    320: { slidesPerView: 2 },
                    768: { slidesPerView: 4 },
                    1024: { slidesPerView: 6 },
                }}
            >
                {categories.map((cat, i) => (
                    <SwiperSlide key={i}>
                        <div className="card-2 bg-9 cursor-pointer" onClick={() => handleClick(cat.id)}>
                            <figure className="img-hover-scale overflow-hidden">
                                <img src={getImageUrl(cat, 'category')} alt={cat.name} style={{height:'80px', objectFit:'cover'}} />
                            </figure>
                            <h6><a onClick={(e) => { e.preventDefault(); handleClick(cat.id); }}>{cat.name}</a></h6>
                            {/* Optionnel : Afficher nombre produits si dispo */}
                            {/* <span>{cat.count || 0} items</span> */}
                        </div>
                    </SwiperSlide>
                ))}
            </Swiper>
        </>
    );
}