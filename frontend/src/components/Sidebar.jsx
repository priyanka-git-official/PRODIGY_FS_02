import { NavLink } from "react-router-dom";

function Sidebar() {
  const linkStyle = ({ isActive }) => ({
    display: "block",
    color: isActive ? "#ffffff" : "#cbd5e1",
    backgroundColor: isActive ? "#4f46e5" : "transparent",
    padding: "12px 15px",
    borderRadius: "8px",
    marginBottom: "8px",
    fontWeight: isActive ? "600" : "400",
    transition: "0.2s"
  });

  return (
    <aside
      style={{
        width: "240px",
        minHeight: "100vh",
        backgroundColor: "#172033",
        padding: "25px 16px",
        flexShrink: 0
      }}
    >
      <h6
        className="text-uppercase mb-4"
        style={{
          color: "#94a3b8",
          fontSize: "11px",
          letterSpacing: "1.5px"
        }}
      >
        Main Menu
      </h6>

      <NavLink to="/dashboard" style={linkStyle}>
        ◈ Dashboard
      </NavLink>

      <NavLink to="/employees" style={linkStyle}>
        ◉ Employees
      </NavLink>

      <NavLink to="/add-employee" style={linkStyle}>
        + Add Employee
      </NavLink>
    </aside>
  );
}

export default Sidebar;