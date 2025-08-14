import { useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import bgImage from "../assets/food.png"; // put your PNG in src/assets folder

export default function Login() {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({ email: "", password: "" });

  const handleChange = (e) =>
    setFormData({ ...formData, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await axios.post("http://localhost:5000/api/auth/login", formData);

      if (res.data.role === "customer") {
        navigate("/customer");
      } else if (res.data.role === "restaurant") {
        navigate("/restaurant");
      } else {
        alert("Unknown role, please contact support.");
      }
    } catch (err) {
      alert(err.response?.data?.message || "Invalid credentials");
    }
  };

  return (
    <div style={styles.page}>
      {/* Left Side Heading with Background */}
      <div style={styles.leftSection}>
  <div style={styles.leftSectionBlur}></div>
  <h1 style={{ ...styles.bigHeading, zIndex: 0, position: "relative" }}>
    Hungry? Let’s Get You In
  </h1>
<p style={{ ...styles.subHeading, zIndex: 0, position: "relative" }}>
  Log in and start your culinary journey today — discover delicious recipes, explore new flavors, 
  and satisfy your cravings in just a few clicks!
</p>
</div>

      {/* Right Side Form */}
      <div style={styles.rightSection}>
        <div style={styles.navbar}>
          <button style={styles.navBtn} onClick={() => navigate("/register")}>
            Signup
          </button>
          <button style={styles.navBtn} onClick={() => navigate("/login")}>
            Login
          </button>
        </div>

        <div style={styles.formContainer}>
          <h2 style={styles.title}>Login</h2>
          <form onSubmit={handleSubmit}>
            <input
              style={styles.input}
              type="email"
              name="email"
              placeholder="Email"
              onChange={handleChange}
              required
            />
            <input
              style={styles.input}
              type="password"
              name="password"
              placeholder="Password"
              onChange={handleChange}
              required
            />
            <button style={styles.btn} type="submit">
              Login
            </button>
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
  color: "white",
  display: "flex",
  flexDirection: "column",
  justifyContent: "center",
  padding: "0 50px",
  backgroundSize: "700px",
  backgroundRepeat: "no-repeat",
  backgroundPosition: "center",
  animation: "floatImage 3.8s ease-in infinite",
  position: "relative", // needed for overlay positioning
  overflow: "hidden",
},

leftSectionBlur: {
  position: "absolute",
  top: 0,
  left: 0,
  width: "100%",
  height: "100%",
  backgroundImage: `url(${bgImage})`,
  backgroundSize: "700px",
  backgroundRepeat: "no-repeat",
  backgroundPosition: "center",
  filter: "blur(4px) brightness(0.8)", // blur + dim
  zIndex: 0,
},

overlay: {
  position: "absolute",
  top: 0,
  left: 0,
  width: "100%",
  height: "100%",
  backgroundColor: "rgba(255, 3, 3, 0.35)", // darkness level
  zIndex: 0,
},
  bigHeading: {
    fontSize: "3.5rem",
    marginBottom: "8px",
    textShadow: "2px 2px 4px rgba(0,0,0,0.4)",
    fontFamily: "'Poppins', sans-serif"
  },
  subHeading: {
    fontSize: "1.4rem",
    Width: "400px",
    lineHeight: "1.3",
    textShadow: "1px 1px 3px rgba(0,0,0,0.3)",
   fontFamily: "'Nunito', sans-serif"

  },
  rightSection: {
    flex: 1,
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    position: "relative",
  },
  navbar: {
    position: "absolute",
    top: "20px",
    right: "20px",
  },
  navBtn: {
    background: "white",
    border: "none",
    padding: "10px 20px",
    marginLeft: "10px",
    borderRadius: "20px",
    fontWeight: "bold",
    cursor: "pointer",
    boxShadow: "0px 4px 6px rgba(0, 0, 0, 0.1)",
  },
  formContainer: {
    background: "white",
    padding: "30px",
    borderRadius: "15px",
    boxShadow: "0px 8px 20px rgba(0, 0, 0, 0.15)",
    width: "350px",
  },
  title: {
    textAlign: "center",
    marginBottom: "20px",
    color: "black",
  },
  input: {
    width: "85%",
    padding: "10px",
    margin: "10px",
    borderRadius: "6px",
    border: "1px solid #060134",
  },
  btn: {
    width: "90%",
    margin: "10px",
    padding: "12px",
    background: "#2C2CD1",
    color: "white",
    border: "none",
    borderRadius: "10px",
    cursor: "pointer",
    fontWeight: "bold",
  },
  
};

/* Animation styles */
const styleSheet = document.styleSheets[0];
styleSheet.insertRule(`
  @keyframes floatImage {
    0%, 100% { transform: translateY(10px); }
    50% { transform: translateY(-20px); }
  }
`, styleSheet.cssRules.length);
