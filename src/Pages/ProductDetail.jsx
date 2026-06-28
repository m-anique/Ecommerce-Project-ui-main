import { useParams, useNavigate } from "react-router-dom";
import Button from "../components/Button";

function ProductDetail({ products, onAddToCart }) {
  const { id } = useParams();
  const navigate = useNavigate();
  const product = products.find((p) => p._id === id);

  if (!product) {
    return (
      <div className="text-center py-20">
        <div className="text-5xl mb-4">😕</div>
        <p className="text-xl text-gray-500 dark:text-gray-400 mb-6">Product not found.</p>
        <Button text="Go to Collections" onClick={() => navigate("/collections")} />
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto px-6 py-12">
      <button
        onClick={() => navigate(-1)}
        className="text-gray-500 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white text-sm mb-6 flex items-center gap-1 transition"
      >
        ← Back
      </button>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
        <img src={product.image} alt={product.name} className="w-full rounded-xl object-cover shadow-lg" />
        <div className="flex flex-col gap-4">
          <span className="text-xs text-gray-400 dark:text-gray-500 uppercase tracking-widest">{product.category}</span>
          <h1 className="text-3xl font-bold dark:text-white">{product.name}</h1>
          <p className="text-green-600 dark:text-green-400 text-2xl font-bold">Rs. {product.price.toLocaleString()}</p>
          <p className="text-gray-600 dark:text-gray-400 leading-relaxed">{product.description}</p>
          <div className="border-t border-gray-200 dark:border-gray-700 pt-4 flex flex-col gap-3">
            <Button
              text="Add to Cart 🛒"
              fullWidth={true}
              onClick={() => { onAddToCart(product); navigate("/cart"); }}
            />
            <Button text="Back to Collections" type="outline" fullWidth={true} onClick={() => navigate("/collections")} />
          </div>
          <p className="text-xs text-gray-400 dark:text-gray-500 text-center">🚚 Free shipping on orders over Rs. 3,000</p>
        </div>
      </div>
    </div>
  );
}

export default ProductDetail;