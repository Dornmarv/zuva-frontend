import { ArrowRight } from "lucide-react";
import Link from "next/link";
import Image from "next/image";

const FeaturedCollection = () => {
    const items = [
        { id: 1, title: "Ankara 2 piece", price: "₦150,000", img: "/ankara-1.jpg" },
        { id: 2, title: "Aso Ebi", price: "₦45,000", img: "/ankara-3.jpg" },
        { id: 3, title: "Contemporary Ankara", price: "₦85,000", img: "/ankara-2.jpg" },

    ];

    return (
        <section className="py-20 bg-stone-50">
            <div className="container mx-auto px-6">
                <div className="flex justify-between items-end mb-12">
                    <div>
                        <h3 className="text-3xl font-serif text-gray-900 mb-2">Latest Arrivals</h3>
                        <p className="text-gray-500">Curated pieces for the modern muse.</p>
                    </div>
                    <Link href="/shop" className="hidden md:flex items-center text-sm font-bold uppercase tracking-widest border-b border-black pb-1 hover:text-yellow-600 hover:border-yellow-600 transition-all">
                        View All <ArrowRight size={16} className="ml-2" />
                    </Link>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {items.map((item) => (
                        <div key={item.id} className="group cursor-pointer">
                            <div className="relative h-[500px] overflow-hidden mb-4">
                                <Image
                                    src={item.img}
                                    alt={item.title}
                                    fill
                                    className="object-cover transition-transform duration-700 group-hover:scale-110"
                                />
                                {/* Quick Add Button */}
                                <div className="absolute bottom-0 left-0 w-full p-4 translate-y-full group-hover:translate-y-0 transition-transform duration-300">
                                    <Link href={`/shop/${item.id}`}>
                                        <button className="w-full bg-white/90 backdrop-blur text-black py-3 uppercase text-xs font-bold hover:bg-black hover:text-white transition-colors">
                                            View Details
                                        </button>
                                    </Link>
                                </div>
                            </div>
                            <h4 className="font-serif text-lg">{item.title}</h4>
                            <p className="text-gray-600 text-sm mt-1">{item.price}</p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default FeaturedCollection;