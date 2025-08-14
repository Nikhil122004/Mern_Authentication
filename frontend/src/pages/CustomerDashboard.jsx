import { Link, Outlet, useNavigate } from "react-router-dom";

export default function CustomerDashboard() {
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem("token"); // or however you handle auth
    navigate("/login");
  };

  return (
    <div style={{ display: "flex", flexDirection: "column", height: "100vh" }}>
      {/* Navbar */}
      <nav style={{
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        background: "#222",
        padding: "10px 20px",
        color: "white"
      }}>
        {/* Left Side: Logo */}
        <div style={{ fontWeight: "bold", fontSize: "1.5rem" }}>ServeNow</div>

        {/* Center: Tabs */}
        <div style={{ display: "flex", gap: "20px" }}>
          <Link to="/customer" style={{ color: "white", textDecoration: "none" }}>Home</Link>
          <Link to="/customer/orders" style={{ color: "white", textDecoration: "none" }}>Orders</Link>
          <Link to="/customer/profile" style={{ color: "white", textDecoration: "none" }}>Profile</Link>
        </div>

        {/* Right Side: Logout */}
        <button onClick={handleLogout} style={{
          background: "red",
          color: "white",
          border: "none",
          padding: "8px 12px",
          borderRadius: "5px",
          cursor: "pointer"
        }}>
          Logout
        </button>
      </nav>

      {/* Page Content */}
      <div style={{ flex: 1, padding: "20px" }}>
        <Outlet />
      </div>
    </div>
  );
}
