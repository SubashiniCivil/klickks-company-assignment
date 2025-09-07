import { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import "./index.css";

function Navbar() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const navigate = useNavigate();

  // Check login state whenever component mounts or storage changes
  useEffect(() => {
    const checkLogin = () => {
      const user = localStorage.getItem("user");
      setIsLoggedIn(!!user);
    };

    checkLogin();

    // Listen for changes in localStorage (e.g., login/register/logout in other tabs)
    window.addEventListener("storage", checkLogin);

    return () => {
      window.removeEventListener("storage", checkLogin);
    };
  }, []);

  const handleLogout = async () => {
    try {
      // Call backend to clear session
      await fetch("http://localhost:5000/api/logout", {
        method: "POST",
        credentials: "include",
      });

      // Clear localStorage/session
      localStorage.removeItem("user");
      setIsLoggedIn(false);

      // Redirect to login
      navigate("/login");
    } catch (err) {
      console.error("Logout failed:", err);
    }
  };

  return (
    <nav className="navbar">
      <h2 className="navbar-logo">Login App</h2>
      <div className="navbar-links">
        {isLoggedIn ? (
          <>
            <Link to="/dashboard">Dashboard</Link>
            <button className="logout-btn" onClick={handleLogout}>
              Logout
            </button>
          </>
        ) : (
          <>
            <Link to="/login">Login</Link>
            <Link to="/register">Register</Link>
          </>
        )}
      </div>
    </nav>
  );
}

export default Navbar;
