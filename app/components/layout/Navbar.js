"use client";

import "../../globals.css";
import Link from "next/link";
import { usePathname } from "next/navigation";

const Navbar = () => {
    const pathname = usePathname();

    return (
        <nav className="bg-base fixed top-0 w-full z-50">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid grid-cols-3 h-16">
                    <div className="flex items-center">
                        <Link
                            href="/#runisec"
                            className="text-2 font-bold text-foreground"
                        >
                            RUNISEC
                        </Link>
                    </div>

                    <div className="flex items-center justify-center">
                        <marquee>
                        </marquee>
                    </div>

                    <div className="flex items-center justify-end space-x-8">
                        <Link
                            href="/#about"
                            className={`text-foreground hover:text-gray-900 ${
                                pathname === "/#about" ? "font-semibold" : ""
                            }`}
                        >
                            about
                        </Link>
                        <Link
                            href="/#ctf"
                            className={`text-foreground hover:text-gray-900 ${
                                pathname === "/#ctf" ? "font-semibold" : ""
                            }`}
                        >
                            ctf
                        </Link>
                        <Link
                            href="/#join"
                            className={`text-foreground hover:text-gray-900 ${
                                pathname === "/#join" ? "font-semibold" : ""
                            }`}
                        >
                            join
                        </Link>
                    </div>
                </div>
            </div>
        </nav>
    );
};

export default Navbar;
