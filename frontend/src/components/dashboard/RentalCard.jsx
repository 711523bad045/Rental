import { Link } from "react-router-dom";
import { FaMapMarkerAlt } from "react-icons/fa";

export default function RentalCard({ rental }) {
  const image =
    rental.rental_images?.length > 0
      ? rental.rental_images[0].image_url
      : "https://placehold.co/600x400?text=No+Image";

  return (
    <div className="bg-white rounded-xl shadow hover:shadow-xl overflow-hidden transition">

      <img
        src={image}
        alt={rental.title}
        className="w-full h-52 object-cover"
      />

      <div className="p-5">

        <h3 className="text-xl font-bold">
          {rental.title}
        </h3>

        <p className="text-gray-500 mt-1">
          {rental.category}
        </p>

        <div className="flex items-center gap-2 mt-3 text-gray-600">
          <FaMapMarkerAlt />
          Location
        </div>

        <div className="mt-4 text-blue-600 font-bold">
          ₹{rental.daily_price}/day
        </div>

        <Link
          to={`/rental/${rental.id}`}
          className="block w-full mt-5 bg-blue-600 text-white rounded-lg py-3 text-center hover:bg-blue-700"
        >
          View Details
        </Link>

      </div>

    </div>
  );
}