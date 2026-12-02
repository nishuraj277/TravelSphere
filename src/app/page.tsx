import Navbar from "../components/Navbar";
import HeroSection from "@/components/hero/HeroSection";
import PopularDestinations from "../components/PopularDestinations";
import BroFooter from "../components/BroFooter";
import Festivals from "../components/Festivals";

export default function Home() {
  return (
    <>
      <Navbar />
      <HeroSection />
      <PopularDestinations />
      <Festivals />
      <BroFooter />
    </>
  );
}