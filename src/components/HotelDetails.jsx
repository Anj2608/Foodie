import { useParams, useNavigate } from "react-router-dom";
import pizza from '../images/pizza.jpg';
import pasta from '../images/pasta.jpg';
import paneer from '../images/paneer.jpg';
import biryani from '../images/biryani.jpeg';
import burger from '../images/burger.jpg'

export default function HotelDetails({addToCart }) {
  const { hotelName } = useParams();
  const navigate = useNavigate();

  const foods = [
    {
      name: "Margherita Pizza",
      price: 299,
      image: pizza,
    },
    {
      name: "Paneer Butter Masala",
      price: 249,
      image: paneer,
    },
    {
      name: "Chicken Biryani",
      price: 349,
      image: biryani,
    },
    {
      name: "Veg Burger",
      price: 199,
      image:burger ,
    },
    {
      name: "Pasta Alfredo",
      price: 279,
      image: pasta,
    },
  ];

  return (
    <div className="py-10 px-6 bg-gray-100 dark:bg-gray-900 min-h-screen">
      <div className="flex justify-between items-center mb-8">
        <h2 className="text-3xl font-bold text-gray-800 dark:text-white">
          🍽️ {decodeURIComponent(hotelName)} - Menu
        </h2>

        {/* Back Button */}
        <button
          onClick={() => navigate(-1)}
          className="bg-yellow-500 hover:bg-yellow-600 text-black px-4 py-2 rounded-lg shadow-md"
        >
          ⬅ Back
        </button>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
        {foods.map((food, index) => (
          <div
            key={index}
            className="bg-white dark:bg-gray-800 rounded-lg shadow-md hover:shadow-xl transition overflow-hidden"
          >
            {/* Food Image */}
            <img
              src={food.image}
              alt={food.name}
              className="w-full h-40 object-cover"
            />

            <div className="p-5">
              <h3 className="text-lg font-semibold text-gray-800 dark:text-white mb-2">
                {food.name}
              </h3>
              <p className="text-gray-600 dark:text-gray-300 mb-2">
                Price: ₹{food.price}
              </p>
              <button  onClick={() => addToCart(food)} className="bg-yellow-500 hover:bg-yellow-600 text-black px-4 py-2 rounded-lg">
                Add to Cart
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
