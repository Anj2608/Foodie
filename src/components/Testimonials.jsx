export default function Testimonials() {
  const reviews = [
    {
      name: "Aarav Singh",
      review: "The food was fresh and delicious! Delivery was super fast too.",
      rating: 5,
    },
    {
      name: "Neha Sharma",
      review: "Loved the variety of dishes available. The taste was amazing!",
      rating: 4,
    },
    {
      name: "Rohan Mehta",
      review: "Great service and hygienic packaging. Will order again.",
      rating: 5,
    },
  ];

  return (
    <div className="py-12 px-6 bg-gray-50 dark:bg-gray-800">
      <h2 className="text-3xl font-bold text-center mb-8 text-gray-800 dark:text-white">
        ⭐ What Our Customers Say
      </h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 max-w-6xl mx-auto">
        {reviews.map((r, index) => (
          <div
            key={index}
            className="bg-white dark:bg-gray-900 shadow-lg rounded-lg p-6 hover:scale-105 transition-transform"
          >
            <p className="text-gray-700 dark:text-gray-300 italic mb-4">
              "{r.review}"
            </p>
            <p className="font-semibold text-gray-900 dark:text-white">
              - {r.name}
            </p>
            <p className="text-yellow-500">{"⭐".repeat(r.rating)}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
