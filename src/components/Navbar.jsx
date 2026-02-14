import { Link } from "react-router-dom";

export default function Navbar({ dark, setDark }) {
  return (
    <nav className="bg-gradient-to-r from-blue-600 to-purple-600 p-4 text-white shadow-lg">
      <div className="max-w-7xl mx-auto flex justify-between items-center">

        {/* Logo */}
        <div className="flex items-center gap-2">
          <img
            src="https://cdn-icons-png.flaticon.com/512/2967/2967350.png"
            className="w-8 h-8"
          />
          <h1 className="font-bold text-xl">MediBed</h1>
        </div>

        {/* Menu */}
        <div className="flex gap-6 items-center font-medium">
          <Link to="/">Home</Link>
          <Link to="/dashboard">Dashboard</Link>
          <Link to="/admin">Admin</Link>
          <Link to="/login">Login</Link>
          <Link to="/register">Signup</Link>

          {/* 🌙 DARK/LIGHT BUTTON */}
          <button
            onClick={() => setDark(!dark)}
            className="bg-black text-white px-4 py-2 rounded-lg"
          >
            {dark ? "☀️ Light" : "🌙 Dark"}
          </button>
        </div>
      </div>
    </nav>
  );
}
