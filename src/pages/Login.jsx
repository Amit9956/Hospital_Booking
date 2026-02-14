import { useState } from "react";
import { Link } from "react-router-dom";

export default function Login() {
  const [showPass, setShowPass] = useState(false);
  const [loading, setLoading] = useState(false);

  const [form, setForm] = useState({
    email: "",
    password: ""
  });

  const handleLogin = () => {
    if (!form.email || !form.password) {
      alert("Enter email & password");
      return;
    }

    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      alert("Login Successful 🚀");
    }, 1200);
  };

  return (
    <div className="min-h-screen flex">

      {/* LEFT IMAGE */}
      <div className="hidden md:flex w-1/2 bg-blue-50 items-center justify-center">
        <img
          src="https://img.freepik.com/free-vector/doctor-character-background_1270-84.jpg"
          className="w-3/4"
        />
      </div>

      {/* RIGHT FORM */}
      <div className="w-full md:w-1/2 flex justify-center items-center bg-blue-50 dark:bg-gray-900">
        <div className="bg-white dark:bg-gray-800 p-8 rounded-xl shadow w-96">
          <h2 className="text-3xl font-bold mb-6 text-center text-blue-600">
            Login
          </h2>

          <input
            type="email"
            placeholder="Email"
            className="w-full p-3 border rounded mb-4"
            value={form.email}
            onChange={(e) => setForm({ ...form, email: e.target.value })}
          />

          <div className="relative mb-4">
            <input
              type={showPass ? "text" : "password"}
              placeholder="Password"
              className="w-full p-3 border rounded"
              value={form.password}
              onChange={(e) => setForm({ ...form, password: e.target.value })}
            />
            <span
              onClick={() => setShowPass(!showPass)}
              className="absolute right-3 top-3 cursor-pointer"
            >
              {showPass ? "🙈" : "👁️"}
            </span>
          </div>

          <button
            onClick={handleLogin}
            className="w-full bg-blue-600 text-white p-3 rounded-lg mb-4 hover:scale-105 transition"
          >
            {loading ? "Logging in..." : "Login"}
          </button>

          <p className="text-center text-sm">
            Don't have an account?{" "}
            <Link to="/register" className="text-blue-600 font-bold">
              Signup
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}
