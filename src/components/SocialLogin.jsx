// src/components/SocialLogin.jsx
import { GoogleAuthProvider, GithubAuthProvider, signInWithPopup } from "firebase/auth";
import { auth } from "../services/firebase";
import { FaGoogle, FaGithub } from "react-icons/fa"; // react-icons for icons

export default function SocialLogin() {
  const handleLogin = async (provider) => {
    try {
      await signInWithPopup(auth, provider);
    } catch (error) {
      alert(error.message);
    }
  };

  return (
    <div className="social-login">
      <button
        onClick={() => handleLogin(new GoogleAuthProvider())}
        className="google"
        title="Login with Google"
      >
        <FaGoogle />
      </button>

      <button
        onClick={() => handleLogin(new GithubAuthProvider())}
        className="github"
        title="Login with GitHub"
      >
        <FaGithub />
      </button>
    </div>
  );
}
