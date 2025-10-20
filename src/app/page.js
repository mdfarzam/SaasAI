import Navbar from "@/components/Navbar";
import Features from "@/pages/Features";
import Hero from "@/pages/Hero";
import Plans from "@/pages/Plans";
import Showcase from "@/pages/Showcase";
import Testimonials from "@/pages/Testimonials";
import Tools from "@/pages/Tools";

export default function Home() {
  return (
    <div className="w-screen h-[120vh] bg-gradient-to-b from-[#C9E6FF] to-[#F8F8F8]">
      <Navbar/>
      <Hero/>
      <Features/> 
      <Showcase/>
      <Tools/>
      <Testimonials/>
      <Plans/>
    </div>
  );
}
