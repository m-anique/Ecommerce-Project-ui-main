import { useState } from "react";
import Button from "../components/Button";
import API from "../api";

function Account() {
  const [isLogin, setIsLogin] = useState(true);
  const [formData, setFormData] = useState({ name: "", email: "", password: "" });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async () => {
    if (!formData.email || !formData.password) {
      setError("Please fill all fields.");
      return;
    }
    setError("");
    setLoading(true);
    try {
      const url = isLogin ? `${API}/auth/login` : `${API}/auth/signup`;
      const body = isLogin
        ? { email: formData.email, password: formData.password }
        : { name: formData.name, email: formData.email, password: formData.password };

      const res = await fetch(url, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(body),
      });

      const data = await res.json();
      if (!res.ok) throw new Error(data.message || "Something went wrong");

      // Token save karo
      localStorage.setItem("token", data.token);
      localStorage.setItem("user", JSON.stringify(data.user));

      alert(isLogin ? `✅ Welcome back, ${data.user.name}!` : `✅ Account created, ${data.user.name}!`);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const inputClass = "border border-gray-300 dark:border-gray-600 dark:bg-gray-700 dark:text-white dark:placeholder-gray-400 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-gray-400 transition w-full";

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100 dark:bg-gray-900 px-4">
      <div className="bg-white dark:bg-gray-800 p-8 rounded-xl shadow w-full max-w-md">
        <div className="text-center mb-6">
          <div className="text-4xl mb-2">👤</div>
          <h2 className="text-2xl font-bold dark:text-white">{isLogin ? "Welcome Back" : "Create Account"}</h2>
          <p className="text-gray-400 text-sm mt-1">{isLogin ? "Login to your account" : "Sign up to get started"}</p>
        </div>
        <div className="flex flex-col gap-4">
          {!isLogin && (
            <input type="text" name="name" placeholder="Full Name" value={formData.name} onChange={handleChange} className={inputClass} />
          )}
          <input type="email" name="email" placeholder="Email" value={formData.email} onChange={handleChange} className={inputClass} />
          <input type="password" name="password" placeholder="Password" value={formData.password} onChange={handleChange} className={inputClass} />

          {error && (
            <p className="text-red-500 text-sm bg-red-50 dark:bg-red-900/20 px-4 py-2 rounded-lg">⚠️ {error}</p>
          )}

          <Button text={loading ? "Please wait..." : isLogin ? "Login" : "Sign Up"} fullWidth={true} onClick={handleSubmit} />
          <p className="text-center text-sm text-gray-500 dark:text-gray-400">
            {isLogin ? "Don't have an account?" : "Already have an account?"}
            <button onClick={() => setIsLogin(!isLogin)} className="text-gray-900 dark:text-white font-semibold ml-1 hover:underline">
              {isLogin ? "Sign Up" : "Login"}
            </button>
          </p>
        </div>
      </div>
    </div>
  );
}

export default Account;