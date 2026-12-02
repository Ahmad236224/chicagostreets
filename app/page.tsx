import Nav from "@/components/Nav";
import Hero from "@/components/Hero";
import Explore from "@/components/Explore";
import Burgers from "@/components/Burgers";
import DeepDish from "@/components/DeepDish";
import Bestsellers from "@/components/Bestsellers";
import LoadedFries from "@/components/LoadedFries";
import Menu from "@/components/Menu";
import Reviews from "@/components/Reviews";
import Instagram from "@/components/Instagram";
import NextStop from "@/components/NextStop";
import Footer from "@/components/Footer";
import MobileOrderBar from "@/components/MobileOrderBar";

export default function Home() {
  return (
    <>
      <a href="#menu" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-full focus:bg-teal focus:px-4 focus:py-2 focus:text-ink">
        Skip to menu
      </a>
      <Nav />
      <main>
        <Hero />
        <Explore />
        <Burgers />
        <DeepDish />
        <Bestsellers />
        <LoadedFries />
        <Menu />
        <Reviews />
        <Instagram />
        <NextStop />
      </main>
      <Footer />
      <MobileOrderBar />
    </>
  );
}
