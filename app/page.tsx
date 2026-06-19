import Hero from "@/components/home/Hero";
import Marquee from "@/components/home/Marquee";
import FeaturedCategories from "@/components/home/FeaturedCategories";
import NewArrivals from "@/components/home/NewArrivals";
import EditorialTeaser from "@/components/home/EditorialTeaser";
import PressStrip from "@/components/home/PressStrip";
import Newsletter from "@/components/home/Newsletter";

export default function Home() {
  return (
    <div className="w-full">
      <Hero />
      <Marquee />
      <FeaturedCategories />
      <NewArrivals />
      <EditorialTeaser />
      <PressStrip />
      <Newsletter />
    </div>
  );
}
