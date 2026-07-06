import {
  FaCar,
  FaMotorcycle,
  FaCamera,
  FaHome,
  FaLaptop,
  FaCouch,
  FaTools,
  FaFootballBall,
} from "react-icons/fa";

const categories = [
  { name: "Cars", icon: <FaCar size={30} /> },
  { name: "Bikes", icon: <FaMotorcycle size={30} /> },
  { name: "Cameras", icon: <FaCamera size={30} /> },
  { name: "Houses", icon: <FaHome size={30} /> },
  { name: "Electronics", icon: <FaLaptop size={30} /> },
  { name: "Furniture", icon: <FaCouch size={30} /> },
  { name: "Tools", icon: <FaTools size={30} /> },
  { name: "Sports", icon: <FaFootballBall size={30} /> },
];

export default function CategorySection() {
  return (
    <div className="mt-12">
      <h2 className="text-3xl font-bold mb-6">
        Browse Categories
      </h2>

      <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-8 gap-5">
        {categories.map((item) => (
          <div
            key={item.name}
            className="bg-white rounded-xl shadow hover:shadow-lg transition p-6 flex flex-col items-center cursor-pointer"
          >
            <div className="text-blue-600">{item.icon}</div>

            <p className="mt-3 font-medium">{item.name}</p>
          </div>
        ))}
      </div>
    </div>
  );
}