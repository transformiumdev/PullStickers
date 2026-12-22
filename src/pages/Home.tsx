import NavBarre from "../components/layouts/NavBarre";
import Categories from "../components/sections/Category";
import HeroSection from "../components/sections/Hero";

export default function HomePage(){
    return(
        <>
        
          <NavBarre/>
        
    <main>
      <HeroSection/>
      <Categories/>
     

    </main>
        
        </>
        
          
    )
}