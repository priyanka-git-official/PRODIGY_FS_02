import { useEffect, useState } from "react";
import { getEmployees } from "../services/employeeService";

function Dashboard() {
  const [employees, setEmployees] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchEmployees = async () => {
      try {
        setLoading(true);
        const data = await getEmployees();
        setEmployees(data);
      } catch (error) {
        console.error("Failed to fetch employees:", error);
        setError("Unable to load dashboard data. Please try again.");
      } finally {
        setLoading(false);
      }
    };

    fetchEmployees();
  }, []);

  const totalEmployees = employees.length;

  const departments = [
    ...new Set(employees.map((employee) => employee.department))
  ];

  const totalDepartments = departments.length;

  const stats = [
    {
      title: "Total Employees",
      value: totalEmployees,
      description: "Employees registered",
      icon: "👥"
    },
    {
      title: "Departments",
      value: totalDepartments,
      description: "Departments represented",
      icon: "🏢"
    },
    {
      title: "Employee Records",
      value: totalEmployees,
      description: "Total records available",
      icon: "📋"
    }
  ];

  return (
    <div className="container-fluid p-4">
      <div className="mb-4">
        <h2 className="fw-bold mb-2">Dashboard</h2>
        <p className="text-muted mb-0">
          Welcome to WorkSphere. Here's an overview of your organization.
        </p>
      </div>

      {loading ? (
        <div className="card shadow-sm p-5 text-center">
          <div className="spinner-border text-primary mx-auto mb-3" />
          <p className="text-muted mb-0">Loading dashboard data...</p>
        </div>
      ) : error ? (
        <div className="alert alert-danger">
          {error}
        </div>
      ) : (
        <>
          <div className="row g-4">
            {stats.map((stat, index) => (
              <div className="col-md-6 col-xl-4" key={index}>
                <div
                  className="card shadow-sm h-100"
                  style={{ borderLeft: "4px solid #4f46e5" }}
                >
                  <div className="card-body p-4">
                    <div className="d-flex justify-content-between align-items-start">
                      <div>
                        <p className="text-muted mb-2">{stat.title}</p>
                        <h2 className="fw-bold mb-2">{stat.value}</h2>
                        <small className="text-muted">
                          {stat.description}
                        </small>
                      </div>

                      <div
                        style={{
                          fontSize: "28px",
                          backgroundColor: "#eef2ff",
                          padding: "10px",
                          borderRadius: "10px"
                        }}
                      >
                        {stat.icon}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="card shadow-sm mt-4">
            <div className="card-body p-4">
              <h5 className="fw-bold mb-3">
                Organization Overview
              </h5>
              <p className="text-muted mb-0">
                WorkSphere helps you manage employee information
                and keep your organization's records organized.
              </p>
            </div>
          </div>
        </>
      )}
    </div>
  );
}

export default Dashboard;