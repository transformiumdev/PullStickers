import About from "../components/sections/About";
import Categories from "../components/sections/Categories";
import Contact from "../components/sections/Contact";
import HeroSection from "../components/sections/Hero";

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <Categories />
      <About />
      <Contact />
    </>
  );
}
