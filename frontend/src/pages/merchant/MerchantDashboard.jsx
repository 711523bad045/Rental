import { Link } from "react-router-dom";

export default function MerchantDashboard() {
  return (
    <div className="max-w-6xl mx-auto p-10">

      <h1 className="text-4xl font-bold mb-10">
        Merchant Dashboard
      </h1>

      <div className="grid md:grid-cols-3 gap-6">

        <Link
          to="/merchant/profile"
          className="border rounded-xl p-8 hover:shadow-lg transition"
        >
          <h2 className="text-2xl font-bold">
            Business Profile
          </h2>

          <p className="mt-2 text-gray-500">
            View and update your business profile
          </p>
        </Link>

        <Link
          to="/merchant/add-rental"
          className="border rounded-xl p-8 hover:shadow-lg transition"
        >
          <h2 className="text-2xl font-bold">
            Add Rental
          </h2>

          <p className="mt-2 text-gray-500">
            Add a new rental item
          </p>
        </Link>

        <Link
          to="/merchant/my-rentals"
          className="border rounded-xl p-8 hover:shadow-lg transition"
        >
          <h2 className="text-2xl font-bold">
            My Rentals
          </h2>

          <p className="mt-2 text-gray-500">
            Manage your rental items
          </p>
        </Link>

        <Link
          to="/merchant/bookings"
          className="border rounded-xl p-8 hover:shadow-lg transition"
        >
          <h2 className="text-2xl font-bold">
            Booking Requests
          </h2>

          <p className="mt-2 text-gray-500">
            View customer booking requests
          </p>
        </Link>

      </div>

    </div>
  );
}