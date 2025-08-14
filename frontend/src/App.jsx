import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import Login from "./pages/Login";
import Register from "./pages/Register";
import CustomerDashboard from "./pages/CustomerDashboard";
import RestaurantDashboard from "./pages/RestaurantDashboard";
import CustomerHome from "./pages/customer/CustomerHome";
import CustomerOrders from "./pages/customer/CustomerOrders";
import CustomerProfile from "./pages/customer/CustomerProfile";

export default function App() {
  return (
    <Router>
      <Routes>
        {/* Redirect root to login */}
        <Route path="/" element={<Navigate to="/login" replace />} />

        {/* Auth Routes */}
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />

        {/* Customer Dashboard */}
        <Route path="/customer" element={<CustomerDashboard />}>
          <Route index element={<CustomerHome />} /> {/* /customer */}
          <Route path="orders" element={<CustomerOrders />} /> {/* /customer/orders */}
          <Route path="profile" element={<CustomerProfile />} /> {/* /customer/profile */}
        </Route>

        {/* Restaurant Dashboard */}
        <Route path="/restaurant" element={<RestaurantDashboard />} />

        {/* Catch-all for undefined routes */}
        <Route path="*" element={<h2>404 - Page Not Found</h2>} />
      </Routes>
    </Router>
  );
}
