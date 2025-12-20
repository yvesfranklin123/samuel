'use client';
import Link from 'next/link';

export default function Home5CategoryDropdown() {
    return (
        <div className="categories-dropdown-wrap style-2 font-heading mt-30">
            <div className="d-flex categori-dropdown-inner">
                <ul>
                    <li><Link href="/shop"> <img src="/assets/imgs/theme/icons/category-1.svg" alt="" />Milks and Dairies</Link></li>
                    <li><Link href="/shop"> <img src="/assets/imgs/theme/icons/category-2.svg" alt="" />Clothing & beauty</Link></li>
                    <li><Link href="/shop"> <img src="/assets/imgs/theme/icons/category-3.svg" alt="" />Pet Foods & Toy</Link></li>
                    <li><Link href="/shop"> <img src="/assets/imgs/theme/icons/category-4.svg" alt="" />Baking material</Link></li>
                    <li><Link href="/shop"> <img src="/assets/imgs/theme/icons/category-5.svg" alt="" />Fresh Fruit</Link></li>
                    <li><Link href="/shop"> <img src="/assets/imgs/theme/icons/category-6.svg" alt="" />Wines & Drinks</Link></li>
                    <li><Link href="/shop"> <img src="/assets/imgs/theme/icons/category-7.svg" alt="" />Fresh Seafood</Link></li>
                    <li><Link href="/shop"> <img src="/assets/imgs/theme/icons/category-8.svg" alt="" />Fast food</Link></li>
                    <li><Link href="/shop"> <img src="/assets/imgs/theme/icons/category-9.svg" alt="" />Vegetables</Link></li>
                    <li><Link href="/shop"> <img src="/assets/imgs/theme/icons/category-10.svg" alt="" />Bread and Juice</Link></li>
                </ul>
            </div>
            <div className="more_categories"><span className="icon"></span> <span className="heading-sm-1">Show more...</span></div>
        </div>
    );
}