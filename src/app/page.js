import Navbar from "@/components/Navbar";
import Features from "@/pages/Features";
import Hero from "@/pages/Hero";
import Showcase from "@/pages/Showcase";
import Tools from "@/pages/Tools";

export default function Home() {
  return (
    <div className="w-screen h-screen bg-gradient-to-b from-[#C9E6FF] to-[#F8F8F8]">
      <Navbar/>
      <Hero/>
      <Features/> 
      <Showcase/> 
      <Tools/>
    </div>
  );
}
