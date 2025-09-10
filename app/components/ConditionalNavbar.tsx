"use client";

import { usePathname } from "next/navigation";
import NavbarComponent from "./Navbar";

export default function ConditionalNavbar() {
    const pathname = usePathname();
    if (pathname === "/login") return null;
    return <NavbarComponent />;
}