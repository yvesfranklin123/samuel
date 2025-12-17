import Link from 'next/link';
import { IoLocationOutline, IoCallOutline, IoArrowForward } from "react-icons/io5";

interface VendorCardProps {
    id: number;
    name: string;
    logo: string;
    productsCount: number;
    since: number;
    rating: number;
    address: string;
    phone: string;
    badges?: { hot?: boolean; best?: boolean; mall?: boolean };
}

export default function VendorCard({ id, name, logo, productsCount, since, rating, address, phone, badges }: VendorCardProps) {
    return (
        <div className="vendor-wrap mb-40">
            <div className="vendor-img-action-wrap">
                <div className="vendor-img">
                    <Link href={`/vendors/${id}`}>
                        <img className="default-img" src={`/assets/imgs/vendor/${logo}`} alt="" />
                    </Link>
                </div>
                {badges && (
                    <div className="product-badges product-badges-position product-badges-mrg">
                        {badges.hot && <span className="hot">Mall</span>}
                        {badges.best && <span className="best">Preferred</span>}
                    </div>
                )}
            </div>
            <div className="vendor-content-wrap">
                <div className="d-flex justify-content-between align-items-end mb-30">
                    <div>
                        <div className="product-category">
                            <span className="text-muted">Since {since}</span>
                        </div>
                        <h4 className="mb-5"><Link href={`/vendors/${id}`}>{name}</Link></h4>
                        <div className="product-rate-cover">
                            <div className="product-rate d-inline-block">
                                <div className="product-rating" style={{ width: `${rating * 20}%` }}></div>
                            </div>
                            <span className="font-small ml-5 text-muted"> ({rating.toFixed(1)})</span>
                        </div>
                    </div>
                    <div className="mb-10">
                        <span className="font-small total-product">{productsCount} products</span>
                    </div>
                </div>
                <div className="vendor-info mb-30">
                    <ul className="contact-infor text-muted">
                        <li><IoLocationOutline className="mr-5" /><strong>Address: </strong> <span>{address}</span></li>
                        <li><IoCallOutline className="mr-5" /><strong>Call Us:</strong><span>{phone}</span></li>
                    </ul>
                </div>
                <Link href={`/vendors/${id}`} className="btn btn-xs">Visit Store <IoArrowForward className="ml-5" /></Link>
            </div>
        </div>
    );
}