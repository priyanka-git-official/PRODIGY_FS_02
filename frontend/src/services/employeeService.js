import API from "./api";

// Add Employee
export const addEmployee = async (employeeData) => {
  const response = await API.post("/employees", employeeData);
  return response.data;
};

// Get All Employees
export const getEmployees = async () => {
  const response = await API.get("/employees");
  return response.data;
};

// Update Employee
export const updateEmployee = async (id, employeeData) => {
  const response = await API.put(`/employees/${id}`, employeeData);
  return response.data;
};

// Delete Employee
export const deleteEmployee = async (id) => {
  const response = await API.delete(`/employees/${id}`);
  return response.data;
};