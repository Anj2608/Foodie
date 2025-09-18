import { Link } from "react-router-dom";
import hotels from "./hotels.json"; // adjust path as needed

export default function Hotel() {
  return (
    <div className="py-10 px-8 bg-gray-100 dark:bg-gray-900">
      <h2 className="text-3xl font-bold text-center mb-8 text-gray-800 dark:text-white">
        🏨 Our Hotels
      </h2>

      <div className="grid grid-cols-1 mx-8 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {hotels.map((hotel, index) => (
          <Link
            key={index}
            to={`/hotel/${encodeURIComponent(hotel.name)}`}
            className="block"
          >
            <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg hover:scale-105 transition-transform overflow-hidden">
              {/* Hotel Image */}
              <img
                src={hotel.image}
                alt={hotel.name}
                className="w-full h-40 object-cover"
              />

              <div className="p-5">
                <h3 className="text-xl font-semibold mb-2 text-gray-800 dark:text-white">
                  {hotel.name}
                </h3>
                <p className="text-gray-600 dark:text-gray-300 mb-2">
                  📍 {hotel.address}
                </p>
                <p className="font-medium text-yellow-600">⭐ {hotel.rating}</p>
              </div>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
