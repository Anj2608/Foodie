import React from "react";

function FoodCard({ food, addToCart }) {
  return (
    <div className="bg-white shadow-md rounded-lg p-4">
      <img src={food.img} alt={food.name} className="w-full h-40 object-cover rounded" />
      <h2 className="text-lg font-semibold mt-2">{food.name}</h2>
      <p className="text-gray-600">₹{food.price}</p>
      <button
        onClick={() => addToCart(food)}
        className="mt-2 w-full bg-yellow-500 text-white px-4 py-2 rounded hover:bg-yellow-600"
      >
        Add to Cart
      </button>
    </div>
  );
}

export default FoodCard;
