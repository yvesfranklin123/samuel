import Link from "next/link";
import { IoHomeOutline } from "react-icons/io5";

interface BreadcrumbProps {
    parent: string;
    sub: string;
    subChild?: string;
}

export default function Breadcrumb({ parent, sub, subChild }: BreadcrumbProps) {
    return (
        <div className="page-header breadcrumb-wrap">
            <div className="container">
                <div className="breadcrumb">
                    <Link href="/" rel="nofollow" className="flex items-center gap-1">
                        <IoHomeOutline className="mb-1"/> Home
                    </Link>
                    <span></span> {parent}
                    <span></span> {sub}
                    {subChild && <><span></span> {subChild}</>}
                </div>
            </div>
        </div>
    );
}