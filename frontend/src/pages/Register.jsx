import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { registerAdmin } from "../services/authService";

function Register() {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    name: "",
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
      const data = await registerAdmin(formData);

      setMessage(data.message);

      setTimeout(() => {
        navigate("/login");
      }, 1500);
    } catch (error) {
      setMessage(
        error.response?.data?.message || "Registration failed."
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
          Create Admin Account
        </h5>

        <form onSubmit={handleSubmit}>
          <div className="mb-3">
            <label className="form-label fw-semibold">
              Full Name
            </label>

            <input
              type="text"
              name="name"
              className="form-control"
              placeholder="Enter your full name"
              value={formData.name}
              onChange={handleChange}
              required
            />
          </div>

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
              placeholder="Create a password"
              value={formData.password}
              onChange={handleChange}
              required
              minLength="6"
            />
          </div>

          {message && (
            <p className="text-center text-danger">
              {message}
            </p>
          )}

          <button type="submit" className="btn btn-primary w-100 py-2 mt-2">
            Create Account
          </button>
        </form>

        <p className="text-center mt-4 mb-0">
          Already have an account?{" "}
          <Link to="/login" className="fw-semibold">
            Login
          </Link>
        </p>
      </div>
    </div>
  );
}

export default Register;