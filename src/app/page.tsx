import Navbar from "@/components/navbar/Navbar";
import Hero from "@/components/hero/Hero";
import ServiceStrip from "@/components/service-strip/ServiceStrip";
import ShopByCategory from "@/components/categories/ShopByCategory";
import Footer from "@/components/footer/Footer";

export default function Home() {
  return (
    <main className="min-h-screen bg-[#0a0a0a] text-white">

      <Navbar />

      <Hero />

      <ServiceStrip />

      <ShopByCategory />

      <Footer />

    </main>
  );
}