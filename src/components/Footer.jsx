export default function Footer() {
  return (
    <footer className="bg-yellow-500 dark:bg-gray-900 text-center py-6 mt-10">
      <p className="text-gray-800 dark:text-gray-200 font-semibold">
        🍴 Foodie – Fresh & Delicious Food Delivered
      </p>
      <p className="text-gray-600 dark:text-gray-400 text-sm mt-2">
        © {new Date().getFullYear()} Foodie. All rights reserved.
      </p>
    </footer>
  );
}
