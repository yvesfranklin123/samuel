'use client';
import { useState, useRef, useEffect } from "react";
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import { IoSearchOutline } from "react-icons/io5";

const images = [
    "/assets/imgs/shop/product-16-2.jpg",
    "/assets/imgs/shop/product-16-1.jpg",
    "/assets/imgs/shop/product-16-3.jpg",
    "/assets/imgs/shop/product-16-4.jpg",
    "/assets/imgs/shop/product-16-5.jpg",
    "/assets/imgs/shop/product-16-6.jpg",
    "/assets/imgs/shop/product-16-7.jpg",
];

const thumbs = [
    "/assets/imgs/shop/thumbnail-3.jpg",
    "/assets/imgs/shop/thumbnail-4.jpg",
    "/assets/imgs/shop/thumbnail-5.jpg",
    "/assets/imgs/shop/thumbnail-6.jpg",
    "/assets/imgs/shop/thumbnail-7.jpg",
    "/assets/imgs/shop/thumbnail-8.jpg",
    "/assets/imgs/shop/thumbnail-9.jpg",
];

export default function ProductImageSlider() {
    const [nav1, setNav1] = useState<Slider | null>(null);
    const [nav2, setNav2] = useState<Slider | null>(null);
    const slider1 = useRef<Slider>(null);
    const slider2 = useRef<Slider>(null);

    useEffect(() => {
        setNav1(slider1.current);
        setNav2(slider2.current);
    }, []);

    // Configuration du Zoom
    const [backgroundPosition, setBackgroundPosition] = useState("0% 0%");
    
    const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
        const { left, top, width, height } = e.currentTarget.getBoundingClientRect();
        const x = ((e.pageX - left) / width) * 100;
        const y = ((e.pageY - top) / height) * 100;
        setBackgroundPosition(`${x}% ${y}%`);
    };

    return (
        <div className="detail-gallery">
            <span className="zoom-icon"><IoSearchOutline /></span>
            
            {/* Slider Principal */}
            <div className="product-image-slider">
                <Slider
                    asNavFor={nav2 as Slider}
                    ref={slider1}
                    arrows={false}
                    fade={true}
                >
                    {images.map((img, index) => (
                        <div key={index}>
                            {/* Zone de l'image avec effet Zoom */}
                            <div 
                                className="zoom-container border-radius-10"
                                style={{ 
                                    position: 'relative', 
                                    overflow: 'hidden', 
                                    cursor: 'crosshair',
                                    height: '500px', // Ajustez selon votre design
                                    width: '100%'
                                }}
                                onMouseMove={handleMouseMove}
                            >
                                {/* Image normale (visible par défaut) */}
                                <img 
                                    src={img} 
                                    alt="product image" 
                                    className="zoom-image-normal"
                                    style={{ width: '100%', height: '100%', objectFit: 'cover' }} 
                                />
                                
                                {/* Image zoomée (visible au survol via CSS) */}
                                <div 
                                    className="zoom-image-hover"
                                    style={{
                                        backgroundImage: `url(${img})`,
                                        backgroundPosition: backgroundPosition,
                                    }}
                                ></div>
                            </div>
                        </div>
                    ))}
                </Slider>
            </div>

            {/* Slider Thumbnails */}
            <div className="slider-nav-thumbnails">
                <Slider
                    asNavFor={nav1 as Slider}
                    ref={slider2}
                    slidesToShow={5}
                    swipeToSlide={true}
                    focusOnSelect={true}
                    arrows={false}
                    className="mt-20"
                >
                    {thumbs.map((thumb, index) => (
                        <div key={index} className="px-2 cursor-pointer">
                            <img src={thumb} alt="thumbnail" className="border-radius-10" style={{width: '100%'}} />
                        </div>
                    ))}
                </Slider>
            </div>

            {/* Styles CSS injectés localement pour le zoom */}
            <style jsx>{`
                .zoom-container:hover .zoom-image-normal {
                    opacity: 0;
                }
                .zoom-image-hover {
                    position: absolute;
                    top: 0;
                    left: 0;
                    width: 100%;
                    height: 100%;
                    background-repeat: no-repeat;
                    background-size: 200%; /* Niveau de zoom */
                    opacity: 0;
                    transition: opacity 0.2s;
                    pointer-events: none;
                }
                .zoom-container:hover .zoom-image-hover {
                    opacity: 1;
                }
            `}</style>
        </div>
    );
}