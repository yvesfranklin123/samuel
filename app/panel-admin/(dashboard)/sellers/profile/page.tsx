import SellerProfile, { SellerProfileData } from "@/components/panel-admin/sellers/SellerProfile";
import Pagination from "@/components/panel-admin/Pagination";

async function getSellerProfile() {
    // Simulation données
    const profile: SellerProfileData = {
        companyName: "Noodles Co.",
        address: "3891 Ranchview Dr. Richardson, California 62639",
        logo: "vendor-2.png",
        totalSales: "238",
        revenue: "$2380",
        manager: "Jerome Bell",
        email: "info@example.com",
        phone: "(229) 555-0109, (808) 555-0111",
        mapImage: "map.jpg",
        products: [
            { name: "Product name", price: "$179.00", img: "1.jpg" },
            { name: "Product name", price: "$179.00", img: "2.jpg" },
            { name: "All Natural Italian-Style", price: "$179.00", img: "3.jpg" },
            { name: "Boomchick apop Sweet & Salty", price: "$179.00", img: "4.jpg" },
            { name: "Product name", price: "$179.00", img: "5.jpg" },
            { name: "Product name", price: "$179.00", img: "6.jpg" },
            { name: "Product name", price: "$179.00", img: "7.jpg" },
            { name: "Apple Airpods CB-133", price: "$179.00", img: "8.jpg" },
            { name: "Product name", price: "$179.00", img: "9.jpg" },
            { name: "Product name", price: "$179.00", img: "10.jpg" },
            { name: "All Natural Italian-Style", price: "$179.00", img: "11.jpg" },
            { name: "Boomchick apop Sweet & Salty", price: "$179.00", img: "12.jpg" },
        ]
    };
    return profile;
}

export default async function SellerProfilePage() {
    const data = await getSellerProfile();

    return (
        <section className="content-main">
            <SellerProfile data={data} />
            <Pagination />
        </section>
    );
}