import { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    setError("");

    const users = JSON.parse(localStorage.getItem("users") || "[]");
    const found = users.find((u) => u.email === email && u.password === password);

    if (!found) {
      setError("Invalid email or password");
      return;
    }

    // eslint-disable-next-line no-unused-vars
    const { password: _pw, ...safeUser } = found;
    localStorage.setItem("currentUser", JSON.stringify(safeUser));
    navigate("/");
  };

  return (
    <div className="min-h-screen bg-white flex items-center justify-center px-6 py-16">
      <div className="w-full max-w-md ">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">Sign In</h1>
        <p className="text-gray-500 mb-10">Welcome back! Enter your details to continue.</p>

        <form onSubmit={handleSubmit} className="space-y-6">
          {error && (
            <p className="text-red-600 text-sm bg-red-50 border border-red-200 rounded-md py-2 px-4">
              {error}
            </p>
          )}

          <div>
            <label className="block font-semibold text-gray-800 text-sm mb-2">
              Your Email
            </label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              className="w-full border border-gray-300 rounded-md px-2 py-2 text-gray-900
                         focus:outline-none focus:ring-2 focus:ring-gray-900 focus:border-gray-900
                         transition-shadow duration-200"
            />
          </div>

          <div>
            <label className="block font-semibold text-gray-800 text-sm mb-2">
              Password
            </label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              className="w-full border border-gray-300 rounded-md px-2 py-2 text-gray-900
                         focus:outline-none focus:ring-2 focus:ring-gray-900 focus:border-gray-900
                         transition-shadow duration-200"
            />
          </div>

          <button
            type="submit"
            className="w-full bg-gray-900 text-white font-semibold text-sm tracking-wide uppercase rounded-xl
                        my-4 py-3.5 hover:bg-gray-800 transition-colors duration-200"
          >
            Sign In
          </button>
        </form>

        <p className="text-center text-gray-600 mt-8">
          Don't have an account?{" "}
          <a href="/signup" className="font-semibold text-gray-900 hover:underline">
            Sign Up
          </a>
        </p>
      </div>
    </div>
  );
}