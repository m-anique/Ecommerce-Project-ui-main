import { useNavigate } from "react-router-dom";
import Button from "./Button";

function ProductCard({ product, onAddToCart }) {
  const navigate = useNavigate();

  return (
    <div className="bg-white dark:bg-gray-800 rounded-xl shadow hover:shadow-md transition-shadow p-4 flex flex-col gap-3">
      <div className="relative overflow-hidden rounded-lg">
        <img
          src={product.image}
          alt={product.name}
          onClick={() => navigate(`/product/${product._id}`)}
          className="w-full h-48 object-cover cursor-pointer hover:scale-105 transition-transform duration-300"
        />
        <span className="absolute top-2 left-2 bg-gray-900 dark:bg-white dark:text-gray-900 text-white text-xs px-2 py-1 rounded-full capitalize">
          {product.category}
        </span>
      </div>
      <h2 className="text-sm font-semibold dark:text-white leading-tight">{product.name}</h2>
      <p className="text-green-600 dark:text-green-400 font-bold">Rs. {product.price.toLocaleString()}</p>
      <div className="flex flex-col gap-2 mt-auto">
        <Button text="View Detail" type="outline" fullWidth={true} onClick={() => navigate(`/product/${product._id}`)} />
        <Button text="Add to Cart" type="primary" fullWidth={true} onClick={() => onAddToCart(product)} />
      </div>
    </div>
  );
}

export default ProductCard;