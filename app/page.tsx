import Nav from "@/components/Nav";
import Hero from "@/components/Hero";
import Marquee from "@/components/Marquee";
import Categories from "@/components/Categories";
import DeepDish from "@/components/DeepDish";
import MoltenLava from "@/components/MoltenLava";
import Burgers from "@/components/Burgers";
import Menu from "@/components/Menu";
import Atmosphere from "@/components/Atmosphere";
import Reviews from "@/components/Reviews";
import Instagram from "@/components/Instagram";
import FinalCta from "@/components/FinalCta";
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
        <Marquee />
        <Categories />
        <DeepDish />
        <MoltenLava />
        <Burgers />
        <Menu />
        <Atmosphere />
        <Reviews />
        <Instagram />
        <FinalCta />
      </main>
      <Footer />
      <MobileOrderBar />
    </>
  );
}
