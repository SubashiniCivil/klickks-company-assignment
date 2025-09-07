import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import "./index.css";

function Dashboard() {
  const [user, setUser] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    const storedUser = localStorage.getItem("user");

    if (!storedUser || storedUser === "undefined") {
      navigate("/login"); // redirect if not logged in
    } else {
      try {
        setUser(JSON.parse(storedUser));
      } catch (error) {
        console.error("Failed to parse user from localStorage:", error);
        localStorage.removeItem("user"); // clear bad data
        navigate("/login");
      }
    }
  }, [navigate]);

  return (
    <div className="dashboard-container">
      <div className="dashboard-card">
        <h1>Main Page</h1>
        {user && (
          <p>
            Welcome, <span>{user.email}</span> 👋
          </p>
        )}
        <p>This is your protected dashboard page.</p>
      </div>
    </div>
  );
}

export default Dashboard;
