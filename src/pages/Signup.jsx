import { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function Signup() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [agreed, setAgreed] = useState(false);
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    setError("");

    if (!agreed) {
      setError("Please agree to the Terms and Conditions");
      return;
    }

    const users = JSON.parse(localStorage.getItem("users") || "[]");

    if (users.some((u) => u.email === email)) {
      setError("Email already registered");
      return;
    }

    const newUser = { name, email, password };
    users.push(newUser);
    localStorage.setItem("users", JSON.stringify(users));

    // eslint-disable-next-line no-unused-vars
    const { password:_Pw,...safeUser } = newUser;
    localStorage.setItem("currentUser", JSON.stringify(safeUser));
    navigate('/')
  };

  return (
    <div className="min-h-screen bg-white flex items-center justify-center px-6 py-16">
      <div className="w-full max-w-md">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">Sign Up</h1>
        <p className="text-gray-500 mb-10">Nice to meet you! Enter your details to register.</p>

        <form onSubmit={handleSubmit} className="space-y-6">
          {error && (
            <p className="text-red-600 text-sm bg-red-50 border border-red-200 rounded-md py-2 px-4">
              {error}
            </p>
          )}

          <div>
            <label className="block font-semibold text-gray-800 text-sm mb-2">
              Your Name
            </label>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
              className="w-full border border-gray-300 rounded-md px-2 py-2 text-gray-900
                         focus:outline-none focus:ring-2 focus:ring-gray-900 focus:border-gray-900
                         transition-shadow duration-200"
            />
          </div>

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

          <label className="flex items-center gap-3 cursor-pointer my-2">
            <input
              type="checkbox"
              checked={agreed}
              onChange={(e) => setAgreed(e.target.checked)}
              className="w-4 h-3 rounded border-gray-300 text-gray-900 focus:ring-gray-900"
            />
            <span className="text-gray-600 text-sm">
              I agree the{" "}
              <a href="/" className="font-semibold text-gray-900 hover:underline">
                Terms and Conditions
              </a>
            </span>
          </label>

          <button
            type="submit"
            className="w-full bg-gray-900 text-white font-semibold text-sm tracking-wide uppercase
                       rounded-md py-3.5 my-3 hover:bg-gray-800 transition-colors duration-200"
          >
            Sign Up
          </button>
        </form>

        <p className="text-center text-gray-600 mt-8">
          Already have an account?{" "}
          <a href="/login" className="font-semibold text-gray-900 hover:underline">
            Sign In
          </a>
        </p>
      </div>
    </div>
  );
}