import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import {
  getEmployees,
  updateEmployee
} from "../services/employeeService";

function EditEmployee() {
  const { id } = useParams();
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
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchEmployee = async () => {
      try {
        const employees = await getEmployees();

        const employee = employees.find(
          (item) => item._id === id
        );

        if (!employee) {
          setMessage("Employee not found.");
          return;
        }

        setFormData({
          name: employee.name,
          email: employee.email,
          department: employee.department,
          position: employee.position,
          salary: employee.salary,
          phone: employee.phone
        });
      } catch (error) {
        setMessage("Failed to load employee details.");
      } finally {
        setLoading(false);
      }
    };

    fetchEmployee();
  }, [id]);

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
      await updateEmployee(id, {
        ...formData,
        name: name.trim(),
        email: email.trim(),
        department: department.trim(),
        position: position.trim(),
        phone: phone.trim(),
        salary: Number(salary)
      });

      setMessageType("success");
      setMessage("Employee updated successfully!");

      setTimeout(() => {
        navigate("/employees");
      }, 1000);

    } catch (error) {
      setMessageType("danger");
      setMessage(
        error.response?.data?.message || "Failed to update employee."
      );
    }
  };

  if (loading) {
    return (
      <div className="container-fluid p-4 text-center">
        <div className="spinner-border text-primary mb-3" />
        <p className="text-muted">Loading employee details...</p>
      </div>
    );
  }

  return (
    <div className="container-fluid p-4">
      <div className="mb-4">
        <h2 className="fw-bold mb-2">Edit Employee</h2>
        <p className="text-muted mb-0">
          Update the employee information below.
        </p>
      </div>

      <div className="card shadow-sm">
        <div className="card-body p-4 p-md-5">
          <h5 className="fw-bold mb-4">Employee Information</h5>

          <form onSubmit={handleSubmit}>
            <div className="row g-4">
              {[
                { label: "Full Name", name: "name", type: "text" },
                { label: "Email Address", name: "email", type: "email" },
                { label: "Department", name: "department", type: "text" },
                { label: "Position", name: "position", type: "text" },
                { label: "Salary", name: "salary", type: "number" },
                { label: "Phone Number", name: "phone", type: "tel" }
              ].map((field) => (
                <div className="col-md-6" key={field.name}>
                  <label className="form-label fw-semibold">
                    {field.label}
                  </label>

                  <input
                    type={field.type}
                    name={field.name}
                    className="form-control"
                    value={formData[field.name]}
                    onChange={handleChange}
                    min={field.type === "number" ? "1" : undefined}
                    maxLength={field.name === "phone" ? 10 : undefined}
                    required
                  />
                </div>
              ))}
            </div>

            {message && (
              <div className={`alert alert-${messageType} mt-4 mb-0`}>
                {message}
              </div>
            )}

            <div className="d-flex gap-2 mt-5">
              <button type="submit" className="btn btn-primary px-4">
                Update Employee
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

export default EditEmployee;