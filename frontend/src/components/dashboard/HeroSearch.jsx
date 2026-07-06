export default function HeroSearch() {
  return (
    <div className="bg-blue-600 text-white py-16 px-8 rounded-xl">
      <h1 className="text-5xl font-bold mb-4">
        Rent Anything Nearby
      </h1>

      <p className="text-lg mb-8">
        Search thousands of rental items instantly.
      </p>

      <div className="bg-white rounded-xl p-3 flex gap-3">
        <input
          className="flex-1 outline-none text-black"
          placeholder="Search bikes, cameras, cars..."
        />

        <button className="bg-blue-600 text-white px-8 py-3 rounded-lg">
          Search
        </button>
      </div>
    </div>
  );
}