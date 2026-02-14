import { useState } from "react";
import { Link } from "react-router-dom";

export default function Register() {
  const [showPass, setShowPass] = useState(false);
  const [loading, setLoading] = useState(false);

  const [form, setForm] = useState({
    name: "",
    email: "",
    password: ""
  });

  const handleSignup = () => {
    if (!form.name || !form.email || !form.password) {
      alert("Please fill all fields");
      return;
    }

    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      alert("Signup Successful 🎉");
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
      <div className="w-full md:w-1/2 flex justify-center  items-center bg-blue-50 dark:bg-gray-900">
        <div className="bg-white dark:bg-gray-800 p-8 rounded-xl shadow w-96">
          <h2 className="text-3xl font-bold mb-6 text-center text-purple-600">
            Create Account
          </h2>

          <input
            placeholder="Full Name"
            className="w-full p-3 border rounded mb-4"
            value={form.name}
            onChange={(e) => setForm({ ...form, name: e.target.value })}
          />

          <input
            placeholder="Email"
            className="w-full p-3 border rounded mb-4"
            value={form.email}
            onChange={(e) => setForm({ ...form, email: e.target.value })}
          />

          {/* PASSWORD */}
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
            onClick={handleSignup}
            className="w-full bg-purple-600 text-white p-3 rounded-lg mb-4 hover:scale-105 transition"
          >
            {loading ? "Creating Account..." : "Signup"}
          </button>

          <p className="text-center text-sm">
            Already have an account?{" "}
            <Link to="/login" className="text-purple-600 font-bold">
              Login
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}
