import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { addEmployee } from "../services/employeeService";

function AddEmployee() {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    department: "",
    position: "",
    salary: "",
    phone: ""
  });

  const [message, setMessage] = useState("");
  const [messageType, setMessageType] = useState("danger");

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });

    setMessage("");
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const { name, email, department, position, salary, phone } = formData;

    if (name.trim().length < 3) {
      setMessage("Name must contain at least 3 characters.");
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setMessage("Please enter a valid email address.");
      return;
    }

    if (department.trim().length < 2 || position.trim().length < 2) {
      setMessage("Department and position must contain at least 2 characters.");
      return;
    }

    if (Number(salary) <= 0 || !Number.isFinite(Number(salary))) {
      setMessage("Please enter a valid salary greater than zero.");
      return;
    }

    if (!/^[0-9]{10}$/.test(phone.trim())) {
      setMessage("Please enter a valid 10-digit phone number.");
      return;
    }

    try {
      await addEmployee({
        ...formData,
        name: name.trim(),
        email: email.trim(),
        department: department.trim(),
        position: position.trim(),
        phone: phone.trim(),
        salary: Number(salary)
      });

      setMessageType("success");
      setMessage("Employee added successfully!");

      setTimeout(() => {
        navigate("/employees");
      }, 1000);

    } catch (error) {
      setMessageType("danger");
      setMessage(
        error.response?.data?.message || "Failed to add employee."
      );
    }
  };

  return (
    <div className="container-fluid p-4">
      <div className="mb-4">
        <h2 className="fw-bold mb-2">Add New Employee</h2>
        <p className="text-muted mb-0">
          Add a new employee to your organization.
        </p>
      </div>

      <div className="card shadow-sm">
        <div className="card-body p-4 p-md-5">
          <h5 className="fw-bold mb-4">Employee Information</h5>

          <form onSubmit={handleSubmit}>
            <div className="row g-4">
              <div className="col-md-6">
                <label className="form-label fw-semibold">Full Name</label>
                <input
                  type="text"
                  name="name"
                  className="form-control"
                  placeholder="Enter full name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="col-md-6">
                <label className="form-label fw-semibold">Email Address</label>
                <input
                  type="email"
                  name="email"
                  className="form-control"
                  placeholder="Enter email address"
                  value={formData.email}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="col-md-6">
                <label className="form-label fw-semibold">Department</label>
                <input
                  type="text"
                  name="department"
                  className="form-control"
                  placeholder="e.g. Engineering"
                  value={formData.department}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="col-md-6">
                <label className="form-label fw-semibold">Position</label>
                <input
                  type="text"
                  name="position"
                  className="form-control"
                  placeholder="e.g. Software Developer"
                  value={formData.position}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="col-md-6">
                <label className="form-label fw-semibold">Salary</label>
                <input
                  type="number"
                  name="salary"
                  className="form-control"
                  placeholder="Enter salary"
                  value={formData.salary}
                  onChange={handleChange}
                  min="1"
                  required
                />
              </div>

              <div className="col-md-6">
                <label className="form-label fw-semibold">Phone Number</label>
                <input
                  type="tel"
                  name="phone"
                  className="form-control"
                  placeholder="10-digit phone number"
                  value={formData.phone}
                  onChange={handleChange}
                  maxLength="10"
                  required
                />
              </div>
            </div>

            {message && (
              <div className={`alert alert-${messageType} mt-4 mb-0`}>
                {message}
              </div>
            )}

            <div className="d-flex gap-2 mt-5">
              <button type="submit" className="btn btn-primary px-4">
                Save Employee
              </button>

              <button
                type="button"
                className="btn btn-light border px-4"
                onClick={() => navigate("/employees")}
              >
                Cancel
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}

export default AddEmployee;