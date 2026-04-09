import { useEffect } from "react";
import { useNavigate, Link } from "react-router-dom";

function Home() {
  const navigate = useNavigate();

  useEffect(() => {
    const userId = localStorage.getItem("userId");

    if (!userId) {
      navigate("/login");
    }
  }, [navigate]);

  const logout = () => {
    localStorage.removeItem("userId");
    navigate("/login");
  };

  return (
    <div>
      <h2>Welcome Home</h2>

      <nav>
        <Link to="/profile">Profile</Link>
        {" | "}
        <button onClick={logout}>Logout</button>
      </nav>
    </div>
  );
}

export default Home;