import { Link } from "react-router-dom";

function Footer() {
  return (
    <footer className="bg-gray-900 dark:bg-gray-950 text-white mt-16 py-10 px-6">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
        <div>
          <h3 className="text-lg font-bold mb-3">MyShop 🛒</h3>
          <p className="text-gray-400 text-sm">Best products at best prices. Quality guaranteed.</p>
        </div>
        <div>
          <h3 className="text-lg font-bold mb-3">Quick Links</h3>
          <ul className="flex flex-col gap-2 text-gray-400 text-sm">
            <li><Link to="/" className="hover:text-white transition">Home</Link></li>
            <li><Link to="/collections" className="hover:text-white transition">Collections</Link></li>
            <li><Link to="/cart" className="hover:text-white transition">Cart</Link></li>
            <li><Link to="/account" className="hover:text-white transition">Account</Link></li>
          </ul>
        </div>
        <div>
          <h3 className="text-lg font-bold mb-3">Contact</h3>
          <p className="text-gray-400 text-sm">myshop@email.com</p>
          <p className="text-gray-400 text-sm">+92 300 0000000</p>
          <p className="text-gray-400 text-sm mt-2">Lahore, Pakistan 🇵🇰</p>
        </div>
      </div>
      <p className="text-center text-gray-500 text-sm mt-8">© 2025 MyShop. All rights reserved.</p>
    </footer>
  );
}

export default Footer;