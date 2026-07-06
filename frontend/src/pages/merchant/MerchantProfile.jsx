import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

import { useAuth } from "../../context/AuthContext";
import {
  createMerchantProfile,
  getMerchantProfile,
} from "../../services/merchantService";

export default function MerchantProfile() {
  const { user } = useAuth();
  const navigate = useNavigate();

  const [businessName, setBusinessName] = useState("");
  const [businessType, setBusinessType] = useState("");
  const [address, setAddress] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    checkMerchant();
  }, []);

  async function checkMerchant() {
    if (!user) return;

    try {
      const merchant = await getMerchantProfile(user.id);

      if (merchant) {
        navigate("/merchant");
        return;
      }
    } catch (err) {
      console.log(err);
    }

    setLoading(false);
  }

  async function handleSubmit(e) {
    e.preventDefault();

    try {
      await createMerchantProfile({
        user_id: user.id,
        business_name: businessName,
        business_type: businessType,
        address,
        latitude: 0,
        longitude: 0,
        verified: false,
      });

      alert("Merchant profile created successfully.");

      navigate("/merchant");
    } catch (err) {
      console.error(err);
      alert(err.message);
    }
  }

  if (loading) {
    return (
      <div className="p-10 text-xl">
        Loading...
      </div>
    );
  }

  return (
    <div className="max-w-xl mx-auto mt-10">

      <h1 className="text-3xl font-bold mb-8">
        Complete Merchant Profile
      </h1>

      <form
        onSubmit={handleSubmit}
        className="space-y-4"
      >
        <input
          className="border p-3 w-full"
          placeholder="Business Name"
          value={businessName}
          onChange={(e) => setBusinessName(e.target.value)}
          required
        />

        <input
          className="border p-3 w-full"
          placeholder="Business Type"
          value={businessType}
          onChange={(e) => setBusinessType(e.target.value)}
          required
        />

        <textarea
          className="border p-3 w-full"
          placeholder="Business Address"
          value={address}
          onChange={(e) => setAddress(e.target.value)}
          required
        />

        <button
          type="submit"
          className="bg-blue-600 text-white px-6 py-3 rounded hover:bg-blue-700"
        >
          Save
        </button>
      </form>

    </div>
  );
}