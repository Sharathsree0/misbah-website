import Hero from "../components/sections/Hero";
import About from "../components/sections/About";
import Brands from "../components/sections/Brands";
import Contact from "../components/sections/Contact";
import Features from "@/components/sections/Features";
import Gallery from "@/components/sections/Gallery";
export default function Home(){
  return (
    <>
      <Hero />
      <About />
      <Brands />
      <Features/>
      <Contact />
      <Gallery/>
    </>
  );
}
