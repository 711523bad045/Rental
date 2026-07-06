import { useEffect, useState } from "react";
import { getAllRentals } from "../../services/rentalService";
import RentalCard from "./RentalCard";

export default function FeaturedRentals() {
  const [rentals, setRentals] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadRentals();
  }, []);

  async function loadRentals() {
    try {
      const data = await getAllRentals();
      console.log(data);
      setRentals(data || []);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  }

  if (loading) {
    return (
      <div className="mt-16">
        <h2 className="text-3xl font-bold mb-8">
          Featured Rentals
        </h2>

        <p>Loading rentals...</p>
      </div>
    );
  }

  return (
    <div className="mt-16">

      <div className="flex justify-between items-center mb-8">
        <h2 className="text-3xl font-bold">
          Featured Rentals
        </h2>
      </div>

      {rentals.length === 0 ? (
        <p>No rentals available.</p>
      ) : (
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">

          {rentals.map((item) => (
            <RentalCard
              key={item.id}
              rental={item}
            />
          ))}

        </div>
      )}

    </div>
  );
}