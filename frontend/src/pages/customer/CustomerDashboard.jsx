import Navbar from "../../components/dashboard/Navbar";
import HeroSearch from "../../components/dashboard/HeroSearch";
import CategorySection from "../../components/dashboard/CategorySection";
import FeaturedRentals from "../../components/dashboard/FeaturedRentals";

export default function CustomerDashboard() {
  return (
    <div className="min-h-screen bg-gray-100">

      <Navbar />

      <div className="max-w-7xl mx-auto p-8">

        <HeroSearch />

        <CategorySection />

        <FeaturedRentals />
      </div>
    </div>
  );
}