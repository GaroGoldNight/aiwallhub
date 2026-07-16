import { FeaturedCategories } from "./components/featured-categories";
import { Footer } from "./components/footer";
import { Hero } from "./components/hero";
import { Navbar } from "./components/navbar";
import { TrendingWallpapers } from "./components/trending-wallpapers";

export default function Home() {
  return (
    <>
      <Navbar />
      <main className="relative min-h-screen bg-[#030303]">
        <Hero />
        <FeaturedCategories />
        <TrendingWallpapers />
      </main>
      <Footer />
    </>
  );
}
