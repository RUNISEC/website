import "../../globals.css";
import Link from "next/link";

const Footer = () => {
    return (
        <footer className="bg-base py-4 fixed bottom-0 w-full">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex items-center justify-center space-x-4">
                    <p className="text-center text-foreground">
                        © 2025 RUNISEC
                    </p>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
