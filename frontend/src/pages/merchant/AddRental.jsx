import { useState } from "react";
import { useNavigate } from "react-router-dom";

import { createRental } from "../../services/rentalService";
import { uploadRentalImages } from "../../services/imageService";
import { getMerchantProfile } from "../../services/merchantService";
import { useAuth } from "../../context/AuthContext";

export default function AddRental() {
  const { user } = useAuth();
  const navigate = useNavigate();

  const [title, setTitle] = useState("");
  const [category, setCategory] = useState("");
  const [description, setDescription] = useState("");
  const [dailyPrice, setDailyPrice] = useState("");
  const [images, setImages] = useState([]);

  async function handleSubmit(e) {
    e.preventDefault();

    try {
      const merchant = await getMerchantProfile(user.id);

      if (!merchant) {
        alert("Please complete your merchant profile first.");
        return;
      }

      // Create Rental
      const rental = await createRental({
        merchant_id: merchant.id,
        title,
        category,
        description,
        daily_price: Number(dailyPrice),
        weekly_price: 0,
        monthly_price: 0,
        available: true,
        latitude: 0,
        longitude: 0,
      });

      // Upload Images
      if (images.length > 0) {
        await uploadRentalImages(rental.id, images);
      }

      alert("Rental added successfully!");

      navigate("/merchant/my-rentals");

    } catch (err) {
      console.error(err);
      alert(err.message);
    }
  }

  return (
    <div className="max-w-xl mx-auto mt-10">

      <h1 className="text-3xl font-bold mb-6">
        Add Rental
      </h1>

      <form
        onSubmit={handleSubmit}
        className="space-y-4"
      >

        <input
          placeholder="Title"
          className="border p-3 w-full"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          required
        />

        <input
          placeholder="Category"
          className="border p-3 w-full"
          value={category}
          onChange={(e) => setCategory(e.target.value)}
          required
        />

        <textarea
          placeholder="Description"
          className="border p-3 w-full"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          required
        />

        <input
          type="number"
          placeholder="Daily Price"
          className="border p-3 w-full"
          value={dailyPrice}
          onChange={(e) => setDailyPrice(e.target.value)}
          required
        />

        <div>
          <label className="block mb-2 font-medium">
            Upload Images
          </label>

          <input
            type="file"
            multiple
            accept="image/*"
            onChange={(e) => setImages([...e.target.files])}
          />
        </div>

        {images.length > 0 && (
          <div className="grid grid-cols-3 gap-3">

            {images.map((file, index) => (
              <img
                key={index}
                src={URL.createObjectURL(file)}
                alt=""
                className="h-24 w-full object-cover rounded border"
              />
            ))}

          </div>
        )}

        <button
          type="submit"
          className="bg-black text-white px-6 py-3 rounded"
        >
          Save Rental
        </button>

      </form>

    </div>
  );
}