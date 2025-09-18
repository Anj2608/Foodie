import { useNavigate } from "react-router-dom";

export default function Checkout({ cart, setCart }) {
  const navigate = useNavigate();
  const total = cart.reduce((acc, item) => acc + item.price, 0);

  const handleCheckout = () => {
    alert("✅ Order placed successfully!");
    setCart([]); // clear cart
    navigate("/");
  };

  return (
    <div className="p-6 max-w-2xl mx-auto bg-white shadow-md rounded">
      <h2 className="text-2xl font-bold mb-4">Checkout</h2>
      {cart.length === 0 ? (
        <p className="text-gray-500">No items in cart</p>
      ) : (
        <>
          <ul>
            {cart.map((item, index) => (
              <li key={index} className="flex justify-between py-1">
                <span>{item.name}</span>
                <span>₹{item.price}</span>
              </li>
            ))}
          </ul>
          <hr className="my-2" />
          <p className="font-semibold mb-4">Total: ₹{total}</p>
          <button
            onClick={handleCheckout}
            className="bg-green-500 hover:bg-green-600 text-white px-4 py-2 rounded"
          >
            Confirm Order
          </button>
        </>
      )}
    </div>
  );
}
