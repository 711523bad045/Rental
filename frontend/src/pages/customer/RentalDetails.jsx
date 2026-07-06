import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";

import { getRentalById } from "../../services/rentalService";
import { createBooking } from "../../services/bookingService";
import { useAuth } from "../../context/AuthContext";

export default function RentalDetails() {
  const { id } = useParams();
  const { user } = useAuth();

  const [rental, setRental] = useState(null);
  const [startDate, setStartDate] = useState("");
  const [endDate, setEndDate] = useState("");

  useEffect(() => {
    loadRental();
  }, []);

  async function loadRental() {
    try {
      const data = await getRentalById(id);
      setRental(data);
    } catch (err) {
      console.error(err);
    }
  }

  if (!rental) {
    return (
      <div className="p-10 text-center text-xl">
        Loading...
      </div>
    );
  }

  const image =
    rental.rental_images?.length > 0
      ? rental.rental_images[0].image_url
      : "https://placehold.co/800x600?text=No+Image";

  const totalDays =
    startDate && endDate
      ? Math.max(
          1,
          Math.ceil(
            (new Date(endDate) - new Date(startDate)) /
              (1000 * 60 * 60 * 24)
          ) + 1
        )
      : 0;

  const totalPrice = totalDays * rental.daily_price;

  async function handleBooking() {
    if (!user) {
      alert("Please login first.");
      return;
    }

    if (!startDate || !endDate) {
      alert("Please select booking dates.");
      return;
    }

    if (new Date(endDate) < new Date(startDate)) {
      alert("End date cannot be before start date.");
      return;
    }

    const booking = {
      customer_id: user.id,
      merchant_id: rental.merchant_id,
      rental_item_id: rental.id,
      start_date: startDate,
      end_date: endDate,
      total_price: totalPrice,
      status: "pending", // IMPORTANT: lowercase
    };

    console.log("Booking Data:", booking);

    try {
      await createBooking(booking);

      alert("Booking Successful!");

      setStartDate("");
      setEndDate("");
    } catch (err) {
      console.error(err);
      alert(err.message);
    }
  }

  return (
    <div className="max-w-6xl mx-auto p-10">

      <div className="grid md:grid-cols-2 gap-10">

        <img
          src={image}
          alt={rental.title}
          className="w-full h-96 object-cover rounded-xl"
        />

        <div>

          <h1 className="text-4xl font-bold">
            {rental.title}
          </h1>

          <p className="text-gray-500 mt-2">
            {rental.category}
          </p>

          <p className="mt-6">
            {rental.description}
          </p>

          <h2 className="text-4xl font-bold text-blue-600 mt-8">
            ₹{rental.daily_price}/day
          </h2>

          <div className="mt-8">

            <label className="block font-medium mb-2">
              Start Date
            </label>

            <input
              type="date"
              className="border rounded-lg p-3 w-full"
              value={startDate}
              onChange={(e) => setStartDate(e.target.value)}
            />

          </div>

          <div className="mt-5">

            <label className="block font-medium mb-2">
              End Date
            </label>

            <input
              type="date"
              className="border rounded-lg p-3 w-full"
              value={endDate}
              onChange={(e) => setEndDate(e.target.value)}
            />

          </div>

          {totalDays > 0 && (
            <div className="mt-8 p-5 border rounded-xl bg-gray-50">

              <p className="text-lg">
                <strong>Total Days:</strong> {totalDays}
              </p>

              <p className="text-3xl font-bold text-green-600 mt-3">
                Total Price: ₹{totalPrice}
              </p>

            </div>
          )}

          <button
            onClick={handleBooking}
            className="mt-8 w-full bg-blue-600 hover:bg-blue-700 text-white py-4 rounded-xl text-lg font-semibold"
          >
            Book Now
          </button>

        </div>

      </div>

    </div>
  );
}