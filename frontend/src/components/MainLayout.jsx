import Navbar from "./Navbar";
import Sidebar from "./Sidebar";
import { Outlet } from "react-router-dom";

function MainLayout() {
  return (
    <div style={{ minHeight: "100vh", backgroundColor: "#f4f6fa" }}>
      <Navbar />

      <div className="d-flex">
        <Sidebar />

        <main
          className="flex-grow-1"
          style={{
            minWidth: 0,
            minHeight: "calc(100vh - 70px)",
            padding: "10px"
          }}
        >
          <Outlet />
        </main>
      </div>
    </div>
  );
}

export default MainLayout;