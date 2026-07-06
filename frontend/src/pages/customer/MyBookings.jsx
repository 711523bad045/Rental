import { useEffect, useState } from "react";
import { useAuth } from "../../context/AuthContext";
import { getCustomerBookings } from "../../services/bookingService";
import { getRentalById } from "../../services/rentalService";

export default function MyBookings() {
  const { user } = useAuth();

  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (user) {
      loadBookings();
    }
  }, [user]);

  async function loadBookings() {
    try {
      const bookingData = await getCustomerBookings(user.id);

      const finalData = await Promise.all(
        bookingData.map(async (booking) => {
          const rental = await getRentalById(booking.rental_item_id);

          return {
            ...booking,
            rental,
          };
        })
      );

      console.log(finalData);

      setBookings(finalData);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  }

  if (loading) {
    return <div className="p-10">Loading...</div>;
  }

  if (bookings.length === 0) {
    return (
      <div className="p-10 text-2xl font-bold">
        No bookings found.
      </div>
    );
  }

  return (
    <div className="max-w-6xl mx-auto p-10">

      <h1 className="text-4xl font-bold mb-8">
        My Bookings
      </h1>

      <div className="space-y-6">

        {bookings.map((booking) => {

          const image =
            booking.rental?.rental_images?.length > 0
              ? booking.rental.rental_images[0].image_url
              : "https://placehold.co/600x400?text=No+Image";

          return (
            <div
              key={booking.id}
              className="bg-white shadow rounded-xl border p-6 flex gap-6"
            >

              <img
                src={image}
                alt=""
                className="w-48 h-36 rounded-lg object-cover"
              />

              <div className="flex-1">

                <h2 className="text-2xl font-bold">
                  {booking.rental?.title}
                </h2>

                <p className="text-gray-500 mt-2">
                  {booking.rental?.category}
                </p>

                <p className="mt-3">
                  <strong>Start:</strong> {booking.start_date}
                </p>

                <p>
                  <strong>End:</strong> {booking.end_date}
                </p>

                <p className="mt-3 text-green-600 text-xl font-bold">
                  ₹{booking.total_price}
                </p>

              </div>

              <div>

                <span className="bg-blue-100 text-blue-700 px-4 py-2 rounded-full capitalize">
                  {booking.status}
                </span>

              </div>

            </div>
          );

        })}

      </div>

    </div>
  );
}