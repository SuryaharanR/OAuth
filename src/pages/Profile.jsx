// src/pages/Profile.jsx
import { useAuth } from "../context/AuthContext";

export default function Profile() {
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
    <div className="auth-card">
      <h2 className="text-3xl font-bold mb-6">Profile</h2>

      {user ? (
        <div className="bg-white p-6 rounded shadow-md w-80 text-center">
          <p className="text-lg font-medium">Email: {user.email}</p>
          {user.photoURL && (
            <img
              src={user.photoURL}
              alt="Profile"
              className="mx-auto mt-4 rounded-full w-24 h-24"
            />
          )}
          <button
            onClick={handleLogout}
            className="mt-6 bg-red-600 text-white px-4 py-2 rounded w-full hover:bg-red-700"
          >
            Logout
          </button>
        </div>
      ) : (
        <p className="error-message">No user logged in</p>
      )}
    </div>
  );
}
