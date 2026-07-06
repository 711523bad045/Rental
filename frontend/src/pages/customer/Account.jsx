import { useNavigate } from "react-router-dom";

import { useAuth } from "../../context/AuthContext";
import { getMerchantProfile } from "../../services/merchantService";

export default function Account() {
  const { user } = useAuth();
  const navigate = useNavigate();
  async function handleMerchant() {
  console.log("User ID:", user.id);

  const merchant = await getMerchantProfile(user.id);

  console.log("Merchant Data:", merchant);

  if (merchant) {
    navigate("/merchant");
  } else {
    navigate("/merchant/complete-profile");
  }
}

  async function handleMerchant() {
    if (!user) {
      alert("Please login first.");
      return;
    }

    try {
      const merchant = await getMerchantProfile(user.id);

      console.log("Merchant Profile:", merchant);

      if (merchant) {
        navigate("/merchant");
      } else {
        navigate("/merchant/complete-profile");
      }
    } catch (err) {
      console.error(err);
      alert("Something went wrong.");
    }
  }

  return (
    <div className="max-w-3xl mx-auto mt-10">

      <h1 className="text-4xl font-bold mb-8">
        My Account
      </h1>

      <div className="space-y-5">

        <button
          onClick={() => navigate("/account/profile")}
          className="w-full border rounded-lg p-5 text-left hover:bg-gray-100"
        >
          My Profile
        </button>

        <button
          onClick={() => navigate("/account/bookings")}
          className="w-full border rounded-lg p-5 text-left hover:bg-gray-100"
        >
          My Bookings
        </button>

        <button
          onClick={() => navigate("/wishlist")}
          className="w-full border rounded-lg p-5 text-left hover:bg-gray-100"
        >
          Wishlist
        </button>

        <button
          onClick={handleMerchant}
          className="w-full bg-blue-600 text-white p-5 rounded-lg hover:bg-blue-700"
        >
          Merchant
        </button>

      </div>

    </div>
  );
}