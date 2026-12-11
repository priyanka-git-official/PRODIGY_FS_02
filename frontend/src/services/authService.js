import API from "./api";

// Admin Registration
export const registerAdmin = async (userData) => {
  const response = await API.post("/auth/register", userData);
  return response.data;
};

// Admin Login
export const loginAdmin = async (userData) => {
  const response = await API.post("/auth/login", userData);
  return response.data;
};

// Admin Logout
export const logoutAdmin = async () => {
  const response = await API.post("/auth/logout");
  return response.data;
};

// Get Currently Logged-in Admin
export const getCurrentAdmin = async () => {
  const response = await API.get("/auth/me");
  return response.data;
};