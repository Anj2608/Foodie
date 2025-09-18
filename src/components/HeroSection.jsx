import bgOne from '../images/bg-2.jpg';

export default function HeroSection() {
  return (
    <>
      <div
        className="h-screen flex items-center justify-center bg-cover bg-center relative"
        style={{ backgroundImage: `url(${bgOne})` }}
      >
        {/* Overlay for better text visibility */}
        <div className="absolute inset-0 bg-black bg-opacity-50"></div>

        {/* Content on top */}
        <div className="relative text-center text-white px-5">
          <h1 className="text-4xl md:text-6xl font-bold mb-4">
            Fresh & Delicious Food Delivered 🍴
          </h1>
          <p className="text-lg md:text-xl mb-6">
            Taste the best meals, made with love and served with care.
          </p>
          <button className="bg-yellow-500 hover:bg-yellow-600 text-black font-semibold px-6 py-3 rounded-lg">
            Order Now
          </button>
        </div>
      </div>
    </>
  );
}
