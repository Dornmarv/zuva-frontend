import { Instagram } from "lucide-react";
import Link from "next/link";

const Footer = () => {
    return (
        <footer className="bg-white pt-20 pb-10 border-t border-gray-100">
            <div className="container mx-auto px-6 grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
                <div>
                    <h2 className="text-2xl font-serif font-bold mb-6">ZUVA</h2>
                    <p className="text-gray-500 text-sm leading-loose">
                        Lagos, Nigeria.<br />
                        Redefining fashion with heritage and modernity.
                    </p>
                </div>
                <div>
                    <h4 className="uppercase text-xs font-bold tracking-widest mb-6">Shop</h4>
                    <ul className="space-y-3 text-sm text-gray-600">
                        <li><Link href="#">New Arrivals</Link></li>
                        <li><Link href="#">Ready to Wear</Link></li>
                        <li><Link href="#">Bridal</Link></li>
                        <li><Link href="#">Accessories</Link></li>
                    </ul>
                </div>
                <div>
                    <h4 className="uppercase text-xs font-bold tracking-widest mb-6">Support</h4>
                    <ul className="space-y-3 text-sm text-gray-600">
                        <li><Link href="#">Size Guide</Link></li>
                        <li><Link href="#">Shipping & Returns</Link></li>
                        <li><Link href="#">Book Consultation</Link></li>
                        <li><Link href="#">FAQ</Link></li>
                    </ul>
                </div>
                <div>
                    <h4 className="uppercase text-xs font-bold tracking-widest mb-6">Newsletter</h4>
                    <p className="text-gray-500 text-sm mb-4">Subscribe for exclusive drops and invites.</p>
                    <div className="flex border-b border-black pb-2">
                        <input type="email" placeholder="Email Address" className="w-full outline-none text-sm placeholder-gray-400" />
                        <button className="uppercase text-xs font-bold">Join</button>
                    </div>
                </div>
            </div>
            <div className="text-center text-gray-400 text-xs border-t border-gray-100 pt-8 flex flex-col md:flex-row justify-between container mx-auto px-6">
                <p>&copy; {new Date().getFullYear()} Zuva Co. All rights reserved.</p>
                <div className="flex space-x-4 mt-4 md:mt-0 justify-center">
                    <Link href="https://www.instagram.com/zuva_co/" target="_blank" rel="noopener noreferrer">
                        <Instagram size={18} className="cursor-pointer hover:text-black" />
                    </Link>
                    {/* Add more social icons as needed */}
                </div>
            </div>
        </footer>
    );
};

export default Footer;