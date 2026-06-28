import { Link } from "react-router-dom";

function Navbar({ cartCount, darkMode, setDarkMode, searchQuery, setSearchQuery }) {
  return (
    <nav className="bg-gray-900 dark:bg-gray-950 text-white px-6 py-4 sticky top-0 z-50 shadow-lg">
      <div className="flex justify-between items-center mb-3">
        <Link to="/" className="text-xl font-bold tracking-tight">
          MyShop 🛒
        </Link>
        <div className="flex gap-6 text-sm">
          <Link to="/" className="hover:text-gray-300 transition">Home</Link>
          <Link to="/collections" className="hover:text-gray-300 transition">Collections</Link>
          <Link to="/account" className="hover:text-gray-300 transition">Account</Link>
        </div>
        <div className="flex items-center gap-3">
          <button
            onClick={() => setDarkMode(!darkMode)}
            className="bg-gray-700 hover:bg-gray-600 px-3 py-2 rounded-lg text-sm transition"
          >
            {darkMode ? "☀️ Light" : "🌙 Dark"}
          </button>
          <Link to="/cart" className="bg-white text-gray-900 px-4 py-2 rounded-lg font-semibold text-sm hover:bg-gray-100 transition">
            🛒 Cart ({cartCount})
          </Link>
        </div>
      </div>
      <div className="relative">
        <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 text-sm">🔍</span>
        <input
          type="text"
          placeholder="Search products..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="w-full bg-gray-800 dark:bg-gray-900 text-white placeholder-gray-400 rounded-lg pl-9 pr-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-gray-500 transition"
        />
        {searchQuery && (
          <button
            onClick={() => setSearchQuery("")}
            className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-white text-sm"
          >
            ✕
          </button>
        )}
      </div>
    </nav>
  );
}

export default Navbar;