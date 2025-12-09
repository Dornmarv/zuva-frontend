import Link from "next/link";
import Image from "next/image";

const BespokeTeaser = () => {
    return (
        <section className="py-24 bg-black text-white relative">
            <div className="container mx-auto px-6 flex flex-col md:flex-row items-center">
                <div className="md:w-1/2 mb-10 md:mb-0 pr-0 md:pr-12">
                    <span className="text-yellow-500 uppercase tracking-widest text-sm font-bold mb-4 block">Zuva Bespoke</span>
                    <h2 className="text-4xl md:text-5xl font-serif mb-6 leading-tight">
                        Made uniquely for you. <br /> Fits like a second skin.
                    </h2>
                    <p className="text-gray-400 mb-8 leading-relaxed">
                        Experience the luxury of custom tailoring. Whether it's a bridal masterpiece or a power suit,
                        our designers work with you to bring your vision to life.
                    </p>
                    <Link href="/bespoke" className="inline-block border border-white px-10 py-4 bg-black text-white text-xs font-bold uppercase tracking-widest hover:bg-white hover:text-black transition-all">
                        Start Your Journey
                    </Link>
                </div>
                <div className="md:w-1/2 relative h-[600px] w-full bg-gray-800">
                    <Image
                        src="/aso-ebi.jpg"
                        alt="Measuring tape and fabric"
                        fill
                        className="object-cover opacity-80"
                    />
                </div>
            </div>
        </section>
    );
};

export default BespokeTeaser;