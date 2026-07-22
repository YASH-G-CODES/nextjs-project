

import Image from "next/image";
import BannerSection from "./compontents/home-components/BannerSection";
import Projects from "./compontents/home-components/Projects";
import ProductCard from "./compontents/common/ProductCard";

export const metadata = {
  
};

export default function Home() {

  metadata.title ="Firstweb - Yash"
  metadata.description = 'First Project by Yash'
 
  
  return (
    <>

    <BannerSection/>
     <Projects/>
     
    
   
    
    </>
  );
}