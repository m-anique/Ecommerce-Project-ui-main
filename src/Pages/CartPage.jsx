import { useNavigate } from "react-router-dom";
import Button from "../components/Button";

function CartPage({ items, onRemove, onUpdateQuantity, cartTotal }) {
  const navigate = useNavigate();

  return (
    <div className="max-w-3xl mx-auto px-6 py-12">
      <h1 className="text-3xl font-bold mb-2 dark:text-white">Your Cart</h1>
      <p className="text-gray-500 dark:text-gray-400 mb-8">
        {items.length} item{items.length !== 1 ? "s" : ""} in your cart
      </p>

      {items.length === 0 ? (
        <div className="text-center py-20">
          <div className="text-6xl mb-4">🛒</div>
          <p className="text-gray-400 text-lg mb-6">Your cart is empty!</p>
          <Button text="Start Shopping" onClick={() => navigate("/collections")} />
        </div>
      ) : (
        <div className="flex flex-col gap-4">
          {items.map((item) => (
            <div key={item._id} className="flex items-center gap-4 bg-white dark:bg-gray-800 p-4 rounded-xl shadow">
              <img
                src={item.image}
                alt={item.name}
                className="w-20 h-20 object-cover rounded-lg cursor-pointer flex-shrink-0"
                onClick={() => navigate(`/product/${item._id}`)}
              />
              <div className="flex-1 min-w-0">
                <p className="font-semibold dark:text-white truncate">{item.name}</p>
                <p className="text-gray-500 dark:text-gray-400 text-sm">Rs. {item.price} each</p>
                <div className="flex items-center gap-2 mt-2">
                  <button
                    onClick={() => onUpdateQuantity(item._id, -1)}
                    className="w-7 h-7 rounded-full border border-gray-300 dark:border-gray-600 flex items-center justify-center text-gray-600 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700 font-bold transition"
                  >
                    −
                  </button>
                  <span className="w-6 text-center font-semibold dark:text-white">{item.quantity}</span>
                  <button
                    onClick={() => onUpdateQuantity(item._id, +1)}
                    className="w-7 h-7 rounded-full border border-gray-300 dark:border-gray-600 flex items-center justify-center text-gray-600 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700 font-bold transition"
                  >
                    +
                  </button>
                </div>
              </div>
              <div className="text-right flex-shrink-0">
                <p className="font-bold dark:text-white">Rs. {item.price * item.quantity}</p>
                <button
                  onClick={() => onRemove(item._id)}
                  className="text-red-500 text-xs hover:text-red-700 mt-1 transition"
                >
                  Remove
                </button>
              </div>
            </div>
          ))}

          <div className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow mt-2">
            <h2 className="text-lg font-bold mb-4 dark:text-white">Order Summary</h2>
            <div className="flex flex-col gap-2 mb-4 text-sm">
              <div className="flex justify-between text-gray-500 dark:text-gray-400">
                <span>Subtotal</span>
                <span>Rs. {cartTotal}</span>
              </div>
              <div className="flex justify-between text-gray-500 dark:text-gray-400">
                <span>Shipping</span>
                <span className="text-green-600">{cartTotal >= 3000 ? "Free 🎉" : "Rs. 200"}</span>
              </div>
              {cartTotal < 3000 && (
                <p className="text-xs text-orange-500">Add Rs. {3000 - cartTotal} more for free shipping!</p>
              )}
            </div>
            <div className="border-t border-gray-200 dark:border-gray-700 pt-4 mb-4">
              <div className="flex justify-between text-lg font-bold dark:text-white">
                <span>Total</span>
                <span>Rs. {cartTotal + (cartTotal >= 3000 ? 0 : 200)}</span>
              </div>
            </div>
            <Button text="Proceed to Checkout →" fullWidth={true} onClick={() => navigate("/checkout")} />
          </div>
        </div>
      )}
    </div>
  );
}

export default CartPage;