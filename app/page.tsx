import Nav from "@/components/Nav";
import Hero from "@/components/Hero";
import Explore from "@/components/Explore";
import Burgers from "@/components/Burgers";
import Bestsellers from "@/components/Bestsellers";
import Menu from "@/components/Menu";
import Reviews from "@/components/Reviews";
import NextStop from "@/components/NextStop";
import Footer from "@/components/Footer";
import MobileOrderBar from "@/components/MobileOrderBar";
import CartDrawer from "@/components/CartDrawer";
import ItemSheet from "@/components/ItemSheet";
import { CartProvider } from "@/lib/cart";

export default function Home() {
  return (
    <CartProvider>
      <a href="#menu" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-full focus:bg-teal focus:px-4 focus:py-2 focus:text-white">
        Skip to menu
      </a>
      <Nav />
      <main>
        <Hero />
        <Explore />
        <Burgers />
        <Bestsellers />
        <Menu />
        <Reviews />
        <NextStop />
      </main>
      <Footer />
      <MobileOrderBar />
      <ItemSheet />
      <CartDrawer />
    </CartProvider>
  );
}
