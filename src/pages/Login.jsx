// src/pages/Login.jsx
import { useState } from "react";
import { useAuth } from "../context/AuthContext";
import SocialLogin from "../components/SocialLogin";
// import ErrorMessage from "../components/ErrorMessage";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const { login } = useAuth(); // ✅ Use login from AuthContext

  const handleLogin = async (e) => {
    e.preventDefault();
    setError("");
    setSuccess("");
    try {
      await login(email, password); // Uses Firebase internally
      setSuccess("User logged in successfully!");
      setEmail("");
      setPassword("");
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <div className="auth-card">
      <form onSubmit={handleLogin} className="bg-white p-6 rounded shadow-md w-80">
        <h2 className="text-2xl font-bold mb-4 text-center">Login</h2>

        <input
          type="email"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="border p-2 mb-3 w-full rounded"
          required
        />

        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          className="border p-2 mb-3 w-full rounded"
          required
        />

        <button
          type="submit"
          className="bg-green-600 text-white px-4 py-2 rounded w-full hover:bg-green-700"
        >
          Login
        </button>

        {/* Display messages */}
            {error && <p className="error-message">{error}</p>}
            {success && <p className="success-message">{success}</p>}


        {/* Social login buttons */}
        <SocialLogin />
      </form>
    </div>
  );
}
