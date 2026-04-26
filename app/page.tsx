import Footer from "@/components/Footer";
import HeroReveal from "@/components/HeroReveal";
import PreOrder from "@/components/PreOrder";
import TechGrid from "@/components/TechGrid";

export default function Home() {
  return (
    <div>
      <HeroReveal />
      <TechGrid />
      <PreOrder />
      <Footer />
    </div>
  );
}
