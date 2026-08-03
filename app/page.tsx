import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Services from "@/components/Services";
import Work from "@/components/Work";
import WhyChoose from "@/components/WhyChoose";
import Footer from "@/components/Footer";
import CTA from "@/components/CTA";
import BackToTop from "@/components/BackToTop";
import Reveal from "@/components/Reveal";
import Industries from "@/components/Industries";
import Agricultural from "@/components/Agricultural";
import ProductPortfolio from "@/components/ProductPortfolio";
import OurProcess from "@/components/OurProcess";
export default function Home() {
  return (
<>
  <Navbar />
  <Hero />
  <About />
  <ProductPortfolio />  
  <OurProcess />
  <Industries />
  <Agricultural />
  <Services />
  <WhyChoose />
  <Footer />
 
</>
  );
} 