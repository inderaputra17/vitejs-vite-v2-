import { Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function Navbar() {
  const { user, role, logout } = useAuth();

  return (
    <nav className="bg-[#e7d7c9] px-6 py-4 shadow flex justify-between items-center">
      <Link to="/" className="font-bold text-lg">Toko Kit SG</Link>

      <div className="flex gap-6 items-center">
        <Link to="/">Home</Link>
        <Link to="/shop">Shop</Link>
        <Link to="/services">Services</Link>
        <Link to="/about">About</Link>

        {role === "merchant" && <Link to="/merchant">Merchant</Link>}
        {role === "superadmin" && <Link to="/admin">Admin</Link>}

        {user ? (
          <button onClick={logout} className="bg-black text-white px-3 py-1 rounded">
            Logout
          </button>
        ) : (
          <Link to="/login" className="underline font-semibold">Login</Link>
        )}
      </div>
    </nav>
  );
}
