// import React from "react";

// function Cart({ cart }) {
//   const total = cart.reduce((acc, item) => acc + item.price, 0);

//   return (
//     <div className="bg-white shadow-md p-4 m-6 rounded">
//       <h2 className="text-xl font-bold mb-2">Your Cart</h2>
//       {cart.length === 0 ? (
//         <p className="text-gray-500">Cart is empty</p>
//       ) : (
//         <>
//           <ul>
//             {cart.map((item, index) => (
//               <li key={index} className="flex justify-between py-1">
//                 <span>{item.name}</span>
//                 <span>₹{item.price}</span>
//               </li>
//             ))}
//           </ul>
//           <hr className="my-2" />
//           <p className="font-semibold">Total: ₹{total}</p>
//         </>
//       )}
//     </div>
//   );
// }

// export default Cart;














import { Link } from "react-router-dom";

function Cart({ cart, removeFromCart }) {
  const total = cart.reduce((acc, item) => acc + item.price, 0);

  return (
    <div className="bg-white shadow-md p-4 m-6 rounded">
      <h2 className="text-xl font-bold mb-2">Your Cart</h2>
      {cart.length === 0 ? (
        <p className="text-gray-500">Cart is empty</p>
      ) : (
        <>
          <ul>
            {cart.map((item, index) => (
              <li
                key={index}
                className="flex justify-between items-center py-1 border-b"
              >
                <span>{item.name}</span>
                <div className="flex gap-2 items-center">
                  <span>₹{item.price}</span>
                  <button
                    onClick={() => removeFromCart(index)}
                    className="text-red-500 hover:underline"
                  >
                    Remove
                  </button>
                </div>
              </li>
            ))}
          </ul>
          <hr className="my-2" />
          <p className="font-semibold">Total: ₹{total}</p>

          <Link
            to="/checkout"
            className="mt-4 inline-block bg-yellow-500 hover:bg-yellow-600 text-black px-4 py-2 rounded"
          >
            Proceed to Checkout
          </Link>
        </>
      )}
    </div>
  );
}

export default Cart;
