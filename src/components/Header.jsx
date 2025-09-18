// "use client";
// import { useState, useEffect } from "react";

// export default function Header() {
//   const [theme, setTheme] = useState("light");

//   useEffect(() => {
//     // Apply theme class to <html>
//     if (theme === "dark") {
//       document.documentElement.classList.add("dark");
//     } else {
//       document.documentElement.classList.remove("dark");
//     }
//   }, [theme]);

//   return (
//     <>
//       <div className="bg-yellow-500 dark:bg-gray-900 py-5 flex justify-between items-center px-5">
//         {/* logo */}
//         <h1 className="text-xl font-bold dark:text-white">🍴 Foodie</h1>

//         <div className="flex items-center gap-4">
//           <button className="bg-black text-white dark:border dark:border-1  px-4 py-1 rounded">
//             Cart
//           </button>

//           {/* Theme Dropdown */}
//           <div className="relative">
//             <select
//               value={theme}
//               onChange={(e) => setTheme(e.target.value)}
//               className="bg-black text-white px-3 py-1 rounded cursor-pointer dark:border dark:border-1"
//             >
//               <option value="light">🌞 Light</option>
//               <option value="dark">🌙 Dark</option>
//             </select>
//           </div>
//         </div>
//       </div>
//     </>
//   );
// }
















"use client";
import { Link } from "react-router-dom";
import { useState, useEffect } from "react";

export default function Header({ cartCount }) {
   const [theme, setTheme] = useState("light");

  useEffect(() => {
    // Apply theme class to <html>
    if (theme === "dark") {
      document.documentElement.classList.add("dark");
    } else {
      document.documentElement.classList.remove("dark");
    }
  }, [theme]);
  return (
    <div className="bg-yellow-500 dark:bg-gray-900 py-5 flex justify-between items-center px-5">
      {/* logo */}
      <Link to="/">
        <h1 className="text-xl font-bold dark:text-white">🍴 Foodie</h1>
      </Link>

      <div className="flex items-center gap-4">
        {/* Cart button with count */}
        <Link
          to="/cart"
          className="bg-black text-white px-4 py-1 rounded flex items-center gap-2"
        >
          Cart 🛒
          {cartCount > 0 && (
            <span className="bg-red-500 px-2 py-0.5 rounded text-sm">
              {cartCount}
            </span>
          )}
        </Link>



        {/* Theme Dropdown */}
          <div className="relative">
            <select
              value={theme}
              onChange={(e) => setTheme(e.target.value)}
              className="bg-black text-white px-3 py-1 rounded cursor-pointer dark:border dark:border-1"
            >
              <option value="light">🌞 Light</option>
              <option value="dark">🌙 Dark</option>
            </select>
          </div> 
      </div>
    </div>
  );
}
