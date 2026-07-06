import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

import { useAuth } from "../../context/AuthContext";
import { getMerchantProfile } from "../../services/merchantService";
import { getMerchantRentals } from "../../services/rentalService";

export default function MyRentals() {
  const { user } = useAuth();

  const [rentals, setRentals] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (user) {
      loadRentals();
    }
  }, [user]);

  async function loadRentals() {
    try {
      const merchant = await getMerchantProfile(user.id);

      if (!merchant) {
        setLoading(false);
        return;
      }

      const data = await getMerchantRentals(merchant.id);

      console.log("Merchant Rentals:", data);

      setRentals(data || []);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  }

  if (loading) {
    return (
      <div className="max-w-6xl mx-auto p-10">
        Loading...
      </div>
    );
  }

  return (
    <div className="max-w-6xl mx-auto p-10">

      <div className="flex justify-between items-center mb-8">
        <h1 className="text-4xl font-bold">
          My Rentals
        </h1>

        <Link
          to="/merchant/add-rental"
          className="bg-black text-white px-5 py-3 rounded-lg"
        >
          + Add Rental
        </Link>
      </div>

      {rentals.length === 0 ? (
        <p>No rentals found.</p>
      ) : (
        <div className="grid md:grid-cols-3 gap-6">

          {rentals.map((item) => {

            const image =
              item.rental_images?.[0]?.image_url ||
              "https://placehold.co/600x400?text=No+Image";

            return (
              <div
                key={item.id}
                className="border rounded-xl overflow-hidden shadow"
              >

                <img
                  src={image}
                  alt={item.title}
                  className="w-full h-52 object-cover"
                />

                <div className="p-5">

                  <h2 className="text-xl font-bold">
                    {item.title}
                  </h2>

                  <p className="text-gray-500">
                    {item.category}
                  </p>

                  <p className="mt-2">
                    ₹{item.daily_price}/day
                  </p>

                  <p
                    className={`mt-2 font-medium ${
                      item.available
                        ? "text-green-600"
                        : "text-red-600"
                    }`}
                  >
                    {item.available ? "Available" : "Unavailable"}
                  </p>

                  <div className="flex gap-3 mt-5">

                    <button className="flex-1 bg-yellow-500 text-white py-2 rounded">
                      Edit
                    </button>

                    <button className="flex-1 bg-red-500 text-white py-2 rounded">
                      Delete
                    </button>

                  </div>

                </div>

              </div>
            );

          })}

        </div>
      )}

    </div>
  );
}