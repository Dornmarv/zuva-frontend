
import BespokeTeaser from '@/components/home/bespoke-teaser';
import FeaturedCollection from '@/components/home/featured-collection';
import Hero from '@/components/home/hero';


export default function Home() {
  return (
    <main className="min-h-screen bg-white text-black selection:bg-yellow-200">
      <Hero />
      <FeaturedCollection />
      <BespokeTeaser />
    </main>
  );
}