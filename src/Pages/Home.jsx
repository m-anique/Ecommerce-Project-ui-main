import ProductCard from "../components/ProductCard";
import Button from "../components/Button";
import { useNavigate } from "react-router-dom";

function Home({ products, onAddToCart, loading, error }) {
  const navigate = useNavigate();
  const featuredProducts = products.slice(0, 4);

  return (
    <div>
      <section className="bg-gray-900 text-white min-h-96 flex flex-col items-center justify-center text-center px-6">
        <h1 className="text-4xl md:text-5xl font-bold mb-4">Welcome to MyShop 🛒</h1>
        <p className="text-gray-400 text-lg mb-8 max-w-xl">Best products at best prices. Quality guaranteed.</p>
        <div className="flex gap-3 flex-wrap justify-center">
          <Button text="Shop Now" onClick={() => navigate("/collections")} />
          <Button text="View Cart" type="outline" onClick={() => navigate("/cart")} />
        </div>
      </section>

      <section className="px-6 py-12">
        <h2 className="text-2xl font-bold mb-2 text-center dark:text-white">Featured Products</h2>
        {loading && <p className="text-center text-gray-400 my-4">Loading products...</p>}
        {error && !loading && (
          <p className="text-center text-red-400 my-4 text-sm">⚠️ {error}</p>
        )}
        {!loading && (
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mt-6">
            {featuredProducts.map((product) => (
              <ProductCard key={product.id} product={product} onAddToCart={onAddToCart} />
            ))}
          </div>
        )}
        <div className="text-center mt-10">
          <Button text="View All Products" type="outline" onClick={() => navigate("/collections")} />
        </div>
      </section>

      <section className="bg-gray-100 dark:bg-gray-800 py-12 px-6 text-center">
        <h2 className="text-2xl font-bold mb-2 dark:text-white">🚚 Free Delivery on Orders over Rs. 3000</h2>
        <p className="text-gray-500 dark:text-gray-400">Shop more, save more. Limited time offer!</p>
      </section>
    </div>
  );
}

export default Home;