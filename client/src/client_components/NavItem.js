"use client";
import { usePathname } from "next/navigation";
import Link from "next/link";

const NavItem = ({ href, label, className }) => {
    const pathname = usePathname();
    const isActive = pathname === href;

    return (
        <Link
            href={href}
            className={`${isActive ? "text-[#a78bf9] border-b-2 border-[#a78bf9]" : "text-gray-400"
                } ${className}`}
        >
            {label}
        </Link>
    );
};

export default NavItem;