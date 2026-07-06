import { useEffect, useState } from "react";
import {
  getMerchantBookings,
  updateBookingStatus,
} from "../../services/bookingService";

import { getMerchantProfile } from "../../services/merchantService";
import { useAuth } from "../../context/AuthContext";

export default function MerchantBookings() {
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
      const merchant = await getMerchantProfile(user.id);

      if (!merchant) {
        setBookings([]);
        return;
      }

      const data = await getMerchantBookings(merchant.id);

      setBookings(data || []);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  }

  async function changeStatus(id, status) {
    try {
      await updateBookingStatus(id, status);
      loadBookings();
    } catch (err) {
      console.error(err);
      alert("Unable to update booking.");
    }
  }

  if (loading) {
    return (
      <div className="max-w-7xl mx-auto p-10">
        <h1 className="text-4xl font-bold mb-8">
          Booking Requests
        </h1>

        <p>Loading...</p>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto p-10">

      <h1 className="text-4xl font-bold mb-8">
        Booking Requests
      </h1>

      {bookings.length === 0 ? (
        <p>No booking requests.</p>
      ) : (
        <div className="space-y-6">

          {bookings.map((booking) => {

            const image =
              booking.rental_items?.rental_images?.length > 0
                ? booking.rental_items.rental_images[0].image_url
                : "https://placehold.co/500x300?text=No+Image";

            return (
              <div
                key={booking.id}
                className="border rounded-xl p-5 flex gap-6 bg-white shadow"
              >

                <img
                  src={image}
                  alt={booking.rental_items?.title}
                  className="w-56 h-40 object-cover rounded-lg"
                />

                <div className="flex-1">

                  <h2 className="text-3xl font-bold">
                    {booking.rental_items?.title}
                  </h2>

                  <p className="mt-3">
                    <strong>Customer:</strong>{" "}
                    {booking.profiles?.full_name}
                  </p>

                  <p>{booking.profiles?.email}</p>

                  <p>{booking.profiles?.phone}</p>

                  <p className="mt-2">
                    <strong>Address:</strong>
                  </p>

                  <p className="text-gray-600">
                    {booking.profiles?.address}
                  </p>

                  {booking.profiles?.latitude &&
                    booking.profiles?.longitude && (
                      <a
                        href={`https://www.google.com/maps?q=${booking.profiles.latitude},${booking.profiles.longitude}`}
                        target="_blank"
                        rel="noreferrer"
                        className="text-blue-600 underline mt-2 inline-block"
                      >
                        📍 View Customer Location
                      </a>
                    )}

                  <p className="mt-4">
                    <strong>Start Date:</strong>{" "}
                    {booking.start_date}
                  </p>

                  <p>
                    <strong>End Date:</strong>{" "}
                    {booking.end_date}
                  </p>

                  <p className="mt-3 text-2xl font-bold text-green-600">
                    ₹{booking.total_price}
                  </p>

                </div>

                <div className="flex. flex-col items-end gap-3">

                  <span
                    className={`px-5 py-2 rounded capitalize text-white ${
                      booking.status === "approved"
                        ? "bg-green-600"
                        : booking.status === "rejected"
                        ? "bg-red-600"
                        : "bg-yellow-500"
                    }`}
                  >
                    {booking.status}
                  </span>

                  {booking.status === "pending" && (
                    <>
                      <button
                        onClick={() =>
                          changeStatus(booking.id, "approved")
                        }
                        className="bg-green-600 hover:bg-green-700 text-white px-5 py-2 rounded"
                      >
                        Approve
                      </button>

                      <button
                        onClick={() =>
                          changeStatus(booking.id, "rejected")
                        }
                        className="bg-red-600 hover:bg-red-700 text-white px-5 py-2 rounded"
                      >
                        Reject
                      </button>
                    </>
                  )}

                </div>

              </div>
            );
          })}

        </div>
      )}

    </div>
  );
}