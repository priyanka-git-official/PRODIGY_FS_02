import { useState, useContext } from "react";
import { useNavigate, Link } from "react-router-dom";
import { AuthContext } from "../context/AuthContext";
import { loginAdmin } from "../services/authService";

function Login() {
  const navigate = useNavigate();
  const { setUser } = useContext(AuthContext);

  const [formData, setFormData] = useState({
    email: "",
    password: ""
  });

  const [message, setMessage] = useState("");

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const data = await loginAdmin(formData);

      setUser(data.user);
      navigate("/dashboard");
    } catch (error) {
      setMessage(
        error.response?.data?.message || "Login failed."
      );
    }
  };

  return (
    <div
      className="d-flex justify-content-center align-items-center p-3"
      style={{
        minHeight: "100vh",
        background: "linear-gradient(135deg, #eef2ff, #f8fafc)"
      }}
    >
      <div
        className="card shadow-lg p-4 p-md-5"
        style={{ width: "100%", maxWidth: "430px" }}
      >
        <div className="text-center mb-4">
          <h2
            className="fw-bold mb-2"
            style={{ color: "#4f46e5", fontSize: "30px" }}
          >
            WorkSphere
          </h2>

          <p className="text-muted mb-0">
            Employee Management System
          </p>
        </div>

        <h5 className="fw-bold text-center mb-4">
          Admin Login
        </h5>

        <form onSubmit={handleSubmit}>
          <div className="mb-3">
            <label className="form-label fw-semibold">
              Email Address
            </label>

            <input
              type="email"
              name="email"
              className="form-control"
              placeholder="Enter your email"
              value={formData.email}
              onChange={handleChange}
              required
            />
          </div>

          <div className="mb-3">
            <label className="form-label fw-semibold">
              Password
            </label>

            <input
              type="password"
              name="password"
              className="form-control"
              placeholder="Enter your password"
              value={formData.password}
              onChange={handleChange}
              required
            />
          </div>

          {message && (
            <p className="text-danger text-center">
              {message}
            </p>
          )}

          <button type="submit" className="btn btn-primary w-100 py-2 mt-2">
            Login
          </button>
        </form>

        <p className="text-center mt-4 mb-0">
          Don't have an account?{" "}
          <Link to="/register" className="fw-semibold">
            Register
          </Link>
        </p>
      </div>
    </div>
  );
}

export default Login;