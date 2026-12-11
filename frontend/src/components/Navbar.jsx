import { useContext } from "react";
import { useNavigate } from "react-router-dom";
import { AuthContext } from "../context/AuthContext";
import { logoutAdmin } from "../services/authService";

function Navbar() {
  const { user, setUser } = useContext(AuthContext);
  const navigate = useNavigate();

  const handleLogout = async () => {
    try {
      await logoutAdmin();
      setUser(null);
      navigate("/login");
    } catch (error) {
      console.error("Logout failed:", error);
    }
  };

  return (
    <nav className="navbar navbar-expand-lg px-4 py-3 bg-white shadow-sm">
      <div className="container-fluid">
        <span
          className="navbar-brand fw-bold mb-0"
          style={{
            color: "#4f46e5",
            fontSize: "24px",
            letterSpacing: "-0.5px"
          }}
        >
          WorkSphere
        </span>

        {user && (
          <div className="d-flex align-items-center gap-3">
            <div className="text-end d-none d-sm-block">
              <div className="fw-semibold">
                {user.name}
              </div>
              <small className="text-muted">
                Administrator
              </small>
            </div>

            <button
              className="btn btn-outline-danger btn-sm px-3"
              onClick={handleLogout}
            >
              Logout
            </button>
          </div>
        )}
      </div>
    </nav>
  );
}

export default Navbar;