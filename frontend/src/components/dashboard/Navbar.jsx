import { Link } from "react-router-dom";
import { FaBell, FaUserCircle } from "react-icons/fa";

export default function Navbar() {
  return (
    <nav className="bg-white shadow-sm px-8 py-4 flex justify-between items-center">

      <Link to="/customer">
        <h1 className="text-2xl font-bold text-blue-600">
          Rental AI
        </h1>
      </Link>

      <div className="flex items-center gap-8">

        <Link
          to="/customer"
          className="hover:text-blue-600 font-medium"
        >
          Home
        </Link>

        <Link
          to="/account/bookings"
          className="hover:text-blue-600 font-medium"
        >
          My Bookings
        </Link>

        <Link
          to="/wishlist"
          className="hover:text-blue-600 font-medium"
        >
          Wishlist
        </Link>

        <FaBell
          size={20}
          className="cursor-pointer"
        />

        <Link to="/account">
          <FaUserCircle
            size={30}
            className="cursor-pointer hover:text-blue-600"
          />
        </Link>

      </div>

    </nav>
  );
}