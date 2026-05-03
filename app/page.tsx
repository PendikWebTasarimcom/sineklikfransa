import Header from "@/components/Header";
import Hero from "@/components/Hero";
import Products from "@/components/Products";
import BrandValue from "@/components/BrandValue";
import Expertise from "@/components/Expertise";
import Process from "@/components/Process";
import Gallery from "@/components/Gallery";
import TrustProofs from "@/components/TrustProofs";
import ServiceRegions from "@/components/ServiceRegions";
import ProductQuality from "@/components/ProductQuality";
import FAQ from "@/components/FAQ";
import CTA from "@/components/CTA";
import Footer from "@/components/Footer";

export default function HomePage() {
  return (
    <main>
      <Header />
      <Hero />
      <Products />
      <BrandValue />
      <Expertise />
      <Process />
      <Gallery />
      <TrustProofs />
      <ServiceRegions />
      <ProductQuality />
      <FAQ />
      <CTA />
      <Footer />
    </main>
  );
}
