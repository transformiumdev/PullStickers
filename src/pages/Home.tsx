import Navbar from "../components/layout/Navbar";
import Categories from "../components/sections/Categories";
import HeroSection from "../components/sections/Hero";

export default function HomePage(){
    return(
        <>
        
          <Navbar/>
        
    <main>
      <HeroSection/>
      <Categories/>
     

    </main>
        
        </>
        
          
    )
}