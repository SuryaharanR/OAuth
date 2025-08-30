// src/pages/ResetPassword.jsx
import { useState } from "react";
import { sendPasswordResetEmail } from "firebase/auth";
import { auth } from "../services/firebase";
import ErrorMessage from "../components/ErrorMessage";

export default function ResetPassword() {
  const [email, setEmail] = useState("");
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const handleReset = async (e) => {
    e.preventDefault();
    try {
      await sendPasswordResetEmail(auth, email);
      setSuccess("Password reset email sent!");
      setError("");
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <form onSubmit={handleReset} className="max-w-sm mx-auto p-4">
      <h2 className="text-xl font-bold mb-4">Reset Password</h2>
      <input type="email" placeholder="Enter your email"
        onChange={(e) => setEmail(e.target.value)}
        className="border p-2 w-full mb-2" />
      <button type="submit" className="bg-yellow-500 text-white w-full py-2 rounded">
        Send Reset Email
      </button>
      <ErrorMessage message={error} />
      {success && <p className="text-green-500 mt-2">{success}</p>}
    </form>
  );
}
