import { useState } from "react";
import { useNavigate } from "react-router-dom";
import Button from "../components/Button";
import API from "../api";

function Checkout({ items, cartTotal }) {
  const navigate = useNavigate();
  const [form, setForm] = useState({ name: "", email: "", phone: "", address: "", city: "", paymentMethod: "cod" });
  const [loading, setLoading] = useState(false);
  const [orderPlaced, setOrderPlaced] = useState(false);
  const [orderId, setOrderId] = useState(null);
  const [error, setError] = useState("");

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const placeOrder = async () => {
    if (!form.name || !form.email || !form.phone || !form.address || !form.city) {
      setError("Please fill all fields.");
      return;
    }
    setError("");
    setLoading(true);
    try {
      const token = localStorage.getItem("token");
      const response = await fetch(`${API}/orders`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Authorization": `Bearer ${token}`
        },
        body: JSON.stringify({
          customerName: form.name,
          email: form.email,
          phone: form.phone,
          address: `${form.address}, ${form.city}`,
          paymentMethod: form.paymentMethod,
          items: items.map((item) => ({
            product: item._id,
            name: item.name,
            price: item.price,
            quantity: item.quantity
          })),
          totalPrice: cartTotal + (cartTotal >= 3000 ? 0 : 200),
        }),
      });
      if (!response.ok) throw new Error("Order failed. Try again.");
      const data = await response.json();
      setOrderId(`ORD-${String(data._id).slice(-4).toUpperCase()}`);
      setOrderPlaced(true);
    } catch (err) {
      setError(err.message || "Something went wrong.");
    } finally {
      setLoading(false);
    }
  };

  if (orderPlaced) {
    return (
      <div className="min-h-[60vh] flex flex-col items-center justify-center px-6 py-12 text-center">
        <div className="text-6xl mb-4">🎉</div>
        <h1 className="text-3xl font-bold mb-2 dark:text-white">Order Placed!</h1>
        <p className="text-gray-500 dark:text-gray-400 mb-2">Thank you, <strong>{form.name}</strong>!</p>
        <p className="text-gray-500 dark:text-gray-400 mb-6">
          Your order ID: <span className="font-mono font-bold text-gray-900 dark:text-white">{orderId}</span>
        </p>
        <p className="text-sm text-gray-400 mb-8">Confirmation sent to <strong>{form.email}</strong></p>
        <Button text="Continue Shopping" onClick={() => navigate("/collections")} />
      </div>
    );
  }

  if (items.length === 0) {
    return (
      <div className="text-center py-20">
        <p className="text-gray-400 text-lg mb-6">No items to checkout!</p>
        <Button text="Go to Cart" onClick={() => navigate("/cart")} />
      </div>
    );
  }

  const inputClass = "w-full border border-gray-300 dark:border-gray-600 dark:bg-gray-700 dark:text-white rounded-lg px-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-gray-400";

  return (
    <div className="max-w-5xl mx-auto px-6 py-12">
      <h1 className="text-3xl font-bold mb-8 dark:text-white">Checkout</h1>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">

        {/* LEFT — Form */}
        <div className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow">
          <h2 className="text-lg font-bold mb-4 dark:text-white">Delivery Details</h2>
          <div className="flex flex-col gap-3">
            <div>
              <label className="text-sm text-gray-600 dark:text-gray-400 mb-1 block">Full Name</label>
              <input type="text" name="name" placeholder="Ali Ahmed" value={form.name} onChange={handleChange} className={inputClass} />
            </div>
            <div>
              <label className="text-sm text-gray-600 dark:text-gray-400 mb-1 block">Email</label>
              <input type="email" name="email" placeholder="ali@email.com" value={form.email} onChange={handleChange} className={inputClass} />
            </div>
            <div>
              <label className="text-sm text-gray-600 dark:text-gray-400 mb-1 block">Phone Number</label>
              <input type="tel" name="phone" placeholder="+92 300 0000000" value={form.phone} onChange={handleChange} className={inputClass} />
            </div>
            <div>
              <label className="text-sm text-gray-600 dark:text-gray-400 mb-1 block">Street Address</label>
              <input type="text" name="address" placeholder="House 12, Street 5, DHA" value={form.address} onChange={handleChange} className={inputClass} />
            </div>
            <div>
              <label className="text-sm text-gray-600 dark:text-gray-400 mb-1 block">City</label>
              <input type="text" name="city" placeholder="Lahore" value={form.city} onChange={handleChange} className={inputClass} />
            </div>
            <div>
              <label className="text-sm text-gray-600 dark:text-gray-400 mb-2 block">Payment Method</label>
              <div className="flex flex-col gap-2">
                {[
                  { value: "cod", label: "💵 Cash on Delivery" },
                  { value: "bank", label: "🏦 Bank Transfer" },
                  { value: "easypaisa", label: "📱 Easypaisa" },
                  { value: "jazzcash", label: "📱 JazzCash" },
                ].map((method) => (
                  <label key={method.value} className="flex items-center gap-3 cursor-pointer p-3 rounded-lg border border-gray-200 dark:border-gray-600 hover:border-gray-400 transition">
                    <input type="radio" name="paymentMethod" value={method.value} checked={form.paymentMethod === method.value} onChange={handleChange} className="accent-gray-900" />
                    <span className="text-sm dark:text-white">{method.label}</span>
                  </label>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* RIGHT — Summary */}
        <div>
          <div className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow mb-4">
            <h2 className="text-lg font-bold mb-4 dark:text-white">Order Summary</h2>
            <div className="flex flex-col gap-3 mb-4">
              {items.map((item) => (
                <div key={item._id} className="flex items-center gap-3">
                  <img src={item.image} alt={item.name} className="w-12 h-12 object-cover rounded-lg" />
                  <div className="flex-1">
                    <p className="text-sm font-medium dark:text-white">{item.name}</p>
                    <p className="text-xs text-gray-500">{item.quantity} × Rs. {item.price}</p>
                  </div>
                  <p className="text-sm font-bold dark:text-white">Rs. {item.price * item.quantity}</p>
                </div>
              ))}
            </div>
            <div className="border-t border-gray-200 dark:border-gray-700 pt-4 flex flex-col gap-2 text-sm">
              <div className="flex justify-between text-gray-500 dark:text-gray-400">
                <span>Subtotal</span><span>Rs. {cartTotal}</span>
              </div>
              <div className="flex justify-between text-gray-500 dark:text-gray-400">
                <span>Shipping</span>
                <span className="text-green-600">{cartTotal >= 3000 ? "Free 🎉" : "Rs. 200"}</span>
              </div>
              <div className="flex justify-between font-bold text-base dark:text-white mt-1">
                <span>Total</span>
                <span>Rs. {cartTotal + (cartTotal >= 3000 ? 0 : 200)}</span>
              </div>
            </div>
          </div>

          {error && (
            <p className="text-red-500 text-sm mb-3 bg-red-50 dark:bg-red-900/20 px-4 py-2 rounded-lg">⚠️ {error}</p>
          )}

          <button
            onClick={placeOrder}
            disabled={loading}
            className="w-full bg-gray-900 dark:bg-white dark:text-gray-900 text-white py-3 rounded-xl font-bold text-base hover:bg-gray-700 dark:hover:bg-gray-100 transition disabled:opacity-60 disabled:cursor-not-allowed"
          >
            {loading ? "Placing Order..." : "Place Order →"}
          </button>
          <p className="text-xs text-gray-400 text-center mt-3">By placing order, you agree to our terms & conditions.</p>
        </div>
      </div>
    </div>
  );
}

export default Checkout;