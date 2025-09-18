// import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
// import "./App.css";
// import Header from "./components/Header";
// import HeroSection from "./components/HeroSection";
// import Hotel from "./components/Hotel";
// import HotelDetails from "./components/HotelDetails";

// function App() {
//   return (
//     <div className="App">
//       <Router>
//         <Header />
//         <Routes>
//           {/* Home route => HeroSection + Hotels */}
//           <Route
//             path="/"
//             element={
//               <>
//                 <HeroSection />
//                 <Hotel />
//               </>
//             }
//           />

//           {/* Hotel details route */}
//           <Route path="/hotel/:hotelName" element={<HotelDetails />} />
//         </Routes>
//       </Router>
//     </div>
//   );
// }

// export default App;























// -----------------------

import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { useState } from "react";
import "./App.css";
import Header from "./components/Header";
import HeroSection from "./components/HeroSection";
import Hotel from "./components/Hotel";
import HotelDetails from "./components/HotelDetails";
import Cart from "./components/Cart";
import Checkout from "./components/Checkout";
import Testimonials from "./components/Testimonials";
import Footer from "./components/Footer";

function App() {
  const [cart, setCart] = useState([]);

  // Add item to cart
  const addToCart = (food) => {
    setCart([...cart, food]);
  };

  // Remove item from cart
  const removeFromCart = (index) => {
    const newCart = [...cart];
    newCart.splice(index, 1);
    setCart(newCart);
  };

  return (
    <div className="App">
      <Router>
        <Header cartCount={cart.length} />
        <Routes>
          {/* Home route */}
          <Route
            path="/"
            element={
              <>
                <HeroSection />
                <Hotel />
                <Testimonials/>
                <Footer/>
              </>
            }
          />

          {/* Hotel details */}
          <Route
            path="/hotel/:hotelName"
            element={<HotelDetails addToCart={addToCart} />}
          />

          {/* Cart page */}
          <Route
            path="/cart"
            element={<Cart cart={cart} removeFromCart={removeFromCart} />}
          />

          {/* Checkout page */}
          <Route
            path="/checkout"
            element={<Checkout cart={cart} setCart={setCart} />}
          />
        </Routes>
      </Router>
    </div>
  );
}

export default App;
