import { useState } from "react";
import ProductCard from "../components/ProductCard";

function Collections({ products, onAddToCart, loading, error }) {
  const [activeFilter, setActiveFilter] = useState("all");
  const categories = ["all", "shoes", "clothing", "electronics", "accessories"];

  const filteredProducts =
    activeFilter === "all"
      ? products
      : products.filter((p) => p.category === activeFilter);

  return (
    <div className="px-6 py-10">
      <h1 className="text-3xl font-bold mb-2 dark:text-white">All Collections</h1>

      {!loading && (
        <p className="text-gray-500 dark:text-gray-400 mb-6">
          {filteredProducts.length} product{filteredProducts.length !== 1 ? "s" : ""} found
        </p>
      )}

      <div className="flex gap-3 flex-wrap mb-8">
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => setActiveFilter(cat)}
            className={`px-4 py-2 rounded-full border font-medium capitalize transition text-sm
              ${activeFilter === cat
                ? "bg-gray-900 text-white border-gray-900 dark:bg-white dark:text-gray-900 dark:border-white"
                : "bg-white dark:bg-gray-800 text-gray-700 dark:text-gray-300 border-gray-300 dark:border-gray-600 hover:border-gray-900 dark:hover:border-gray-400"
              }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {loading && (
        <p className="text-center text-gray-400 my-10">Loading products...</p>
      )}

      {error && !loading && (
        <p className="text-center text-red-400 my-4 text-sm">⚠️ {error}</p>
      )}

      {!loading && filteredProducts.length > 0 && (
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {filteredProducts.map((product) => (
            <ProductCard key={product.id} product={product} onAddToCart={onAddToCart} />
          ))}
        </div>
      )}

      {!loading && filteredProducts.length === 0 && (
        <div className="text-center py-20">
          <div className="text-5xl mb-4">🔍</div>
          <p className="text-gray-400 dark:text-gray-500 text-lg">No products found.</p>
          <p className="text-gray-400 dark:text-gray-600 text-sm mt-2">Try a different search or category.</p>
        </div>
      )}
    </div>
  );
}

export default Collections;