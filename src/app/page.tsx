import Navbar from "../components/layout/Navbar";
import Hero from "../components/sections/Hero";
import About from "../components/sections/About";
import Brands from "../components/sections/Brands";
import Categories from "../components/sections/Categories";
import Contact from "../components/sections/Contact";
import Footer from "../components/layout/Footer";
export default function Home(){
  return (
    <>
      <Navbar />
      <Hero />
      <About />
      <Brands />
      <Categories />
      <Contact />
      <Footer />
    </>
  );
}
