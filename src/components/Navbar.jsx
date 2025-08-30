// src/components/Navbar.jsx
import { Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function Navbar() {
  const { user, logout } = useAuth();

  const handleLogout = async () => {
    try {
      await logout();
      alert("Logged out successfully!");
    } catch (err) {
      console.error(err.message);
    }
  };

  return (
    <nav className="bg-blue text-white fixed w-full top-0 z-50 shadow-md">
      <div className="max-w-7xl mx-auto flex justify-between items-center px-6 py-4">
        {/* Logo / Brand aligned left */}
        <Link to="/" className="text-xl font-bold hover:text-gray-300">
          React OAuth App
        </Link>

        {/* Navigation Links aligned right */}
        <div className="flex items-center space-x-4">
          <Link to="/" className="hover:text-gray-300">
            Home
          </Link>

          {!user && (
            <>
              <Link
                to="/login"
                className="px-4 py-2 bg-green-600 rounded-md hover:bg-green-700 transition"
              >
                Login
              </Link>
              <Link
                to="/register"
                className="px-4 py-2 bg-green-600 rounded-md hover:bg-green-700 transition"
              >
                Register
              </Link>
            </>
          )}

          {user && (
            <>
              <Link
                to="/profile"
                className="px-4 py-2 bg-gray-800 rounded-md hover:bg-gray-700 transition"
              >
                Profile
              </Link>
              <button
                onClick={handleLogout}
                className="px-4 py-2 bg-red-600 rounded-md hover:bg-red-700 transition"
              >
                Logout
              </button>
            </>
          )}
        </div>
      </div>
    </nav>
  );
}
