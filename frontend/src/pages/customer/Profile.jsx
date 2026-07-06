import { useEffect, useState } from "react";
import { useAuth } from "../../context/AuthContext";
import {
  getProfile,
  updateProfile,
} from "../../services/profileService";

export default function Profile() {
  const { user } = useAuth();

  const [loading, setLoading] = useState(true);

  const [fullName, setFullName] = useState("");
  const [phone, setPhone] = useState("");
  const [address, setAddress] = useState("");

  const [latitude, setLatitude] = useState("");
  const [longitude, setLongitude] = useState("");

  useEffect(() => {
    if (user) {
      loadProfile();
    }
  }, [user]);

  async function loadProfile() {
    try {
      const data = await getProfile(user.id);

      if (data) {
        setFullName(data.full_name || "");
        setPhone(data.phone || "");
        setAddress(data.address || "");
        setLatitude(data.latitude || "");
        setLongitude(data.longitude || "");
      }
    } catch (err) {
      console.log(err);
    }

    setLoading(false);
  }

  function getCurrentLocation() {
    if (!navigator.geolocation) {
      alert("Geolocation is not supported.");
      return;
    }

    navigator.geolocation.getCurrentPosition(
      (position) => {
        setLatitude(position.coords.latitude);
        setLongitude(position.coords.longitude);
      },
      () => {
        alert("Location permission denied.");
      }
    );
  }

  async function handleSave() {
    try {
      await updateProfile(user.id, {
        full_name: fullName,
        phone,
        address,
        latitude,
        longitude,
      });

      alert("Profile Updated Successfully");
    } catch (err) {
      console.log(err);
      alert(err.message);
    }
  }

  if (loading) {
    return (
      <div className="p-10">
        Loading...
      </div>
    );
  }

  return (
    <div className="max-w-2xl mx-auto p-10">

      <h1 className="text-4xl font-bold mb-8">
        My Profile
      </h1>

      <div className="space-y-5">

        <input
          className="border p-3 rounded-lg w-full"
          placeholder="Full Name"
          value={fullName}
          onChange={(e) => setFullName(e.target.value)}
        />

        <input
          className="border p-3 rounded-lg w-full"
          placeholder="Phone"
          value={phone}
          onChange={(e) => setPhone(e.target.value)}
        />

        <textarea
          className="border p-3 rounded-lg w-full"
          placeholder="Address"
          value={address}
          onChange={(e) => setAddress(e.target.value)}
        />

        <input
          className="border p-3 rounded-lg w-full"
          placeholder="Latitude"
          value={latitude}
          readOnly
        />

        <input
          className="border p-3 rounded-lg w-full"
          placeholder="Longitude"
          value={longitude}
          readOnly
        />

        <button
          onClick={getCurrentLocation}
          className="w-full bg-green-600 text-white py-3 rounded-lg"
        >
          📍 Use Current Location
        </button>

        <button
          onClick={handleSave}
          className="w-full bg-blue-600 text-white py-3 rounded-lg"
        >
          Save Profile
        </button>

      </div>

    </div>
  );
}