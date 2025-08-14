import { useState } from "react";
import axios from "axios";
import { useNavigate, Link } from "react-router-dom";
import foodImage from "../assets/food.png";

export default function Register() {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    role: "customer",
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await axios.post("http://localhost:5000/api/auth/register", formData);
      alert("Registration successful");
      navigate("/login");
    } catch (err) {
      alert("Error: " + (err.response?.data?.message || err.message));
    }
  };

  return (
    <div style={styles.page}>
      {/* Left Side Heading */}
      <div style={styles.leftSection}>
        <div style={styles.leftSectionBg}></div> {/* Blurred Background */}
        <div style={styles.brandingBox}>
          <h1 style={styles.bigHeading}>Join the ServeNow Family</h1>
          <p style={styles.subHeading}>
            Discover the best restaurants near you, explore trending dishes, and order your favorites in minutes — all with a few taps. Enjoy fast delivery, exclusive offers, and a taste experience you’ll love.
          </p>
        </div>
      </div>

      {/* Right Side Form */}
      <div style={styles.rightSection}>
        <div style={styles.topButtons}>
          <Link to="/login" style={styles.navButton}>Login</Link>
          <Link to="/register" style={styles.navButton}>Signup</Link>
        </div>
        <div style={styles.card}>
          <h2 style={styles.heading}>Register</h2>
          <form style={styles.form} onSubmit={handleSubmit}>
            <input
              style={styles.input}
              type="text"
              name="name"
              placeholder="Name"
              value={formData.name}
              onChange={handleChange}
              required
            />
            <input
              style={styles.input}
              type="email"
              name="email"
              placeholder="Email"
              value={formData.email}
              onChange={handleChange}
              required
            />
            <input
              style={styles.input}
              type="password"
              name="password"
              placeholder="Password"
              value={formData.password}
              onChange={handleChange}
              required
            />
            <select
              style={styles.input}
              name="role"
              value={formData.role}
              onChange={handleChange}
            >
              <option value="customer">Customer</option>
              <option value="restaurant">Restaurant Owner</option>
            </select>
            <button style={styles.button} type="submit">Register</button>
          </form>
        </div>
      </div>
    </div>
  );
}

const styles = {
  page: {
    height: "100vh",
    background: "linear-gradient(90deg, #290d0dff 30%, #5249edff 70%, #d0d703ff 50% )",
    display: "flex",
    fontFamily: "Arial, sans-serif",
  },
  leftSection: {
    flex: 1,
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    padding: "40px",
    position: "relative",
    overflow: "hidden",
  },
  leftSectionBg: {
    position: "absolute",
    top: 0,
    left: 0,
    width: "100%",
    height: "100%",
    backgroundImage: `url(${foodImage})`,
    backgroundSize: "700px",
    backgroundPosition: "center",
    backgroundRepeat: "no-repeat",
    filter: "blur(4px)",
    zIndex: 0,
    animation: "floatImage 3.8s ease-in infinite"
  },
  brandingBox: {
    position: "relative",
    zIndex: 1,
    textAlign: "center",
  },
  bigHeading: {
    fontSize: "3.5rem",
    fontWeight: "bold",
    color: "#ffffffff",
    marginBottom: "10px",
    whiteSpace: "nowrap",
    
  },
  subHeading: {
    fontSize: "1.5rem",
    color: "#f7eaeaff",
    lineHeight: "1.3",
    fontFamily: "'Poppins', sans-serif",
  },
  rightSection: {
    flex: 1,
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    position: "relative",
  },
  topButtons: {
    position: "absolute",
    top: "20px",
    right: "20px",
    display: "flex",
    gap: "10px",
  },
  navButton: {
    background: "white",
    borderRadius: "999px",
    padding: "10px 20px",
    textDecoration: "none",
    color: "black",
    fontWeight: "bold",
    boxShadow: "0px 4px 6px rgba(0,0,0,0.1)",
  },
  card: {
    background: "white",
    padding: "50px",
    borderRadius: "15px",
    boxShadow: "0 4px 10px rgba(0,0,0,0.1)",
    width: "300px",
    textAlign: "center",
  },
  heading: {
    marginBottom: "20px",
    color: "#000000",
  },
  form: {
    display: "flex",
    flexDirection: "column",
  },
  input: {
    padding: "10px",
    marginBottom: "10px",
    borderRadius: "5px",
    border: "1px solid #ccc",
  },
  button: {
    padding: "10px",
    backgroundColor: "#1a31b7",
    color: "white",
    border: "none",
    borderRadius: "5px",
    cursor: "pointer",
    fontWeight: "bold",
  },
};
