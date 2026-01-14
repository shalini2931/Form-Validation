import { useState } from "react";
import axios from "axios";

function App() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [remember, setRemember] = useState(false);
  const [message, setMessage] = useState("");

  const [emailError, setEmailError] = useState(false);
  const [passwordError, setPasswordError] = useState(false);

  const handleLogin = async () => {
    setEmailError(false);
    setPasswordError(false);
    setMessage("");

    let error = false;

    if (email.trim() === "" || !email.includes("@")) {
      setEmailError(true);
      error = true;
    }

    if (password.trim() === "" || password.length !== 6) {
      setPasswordError(true);
      error = true;
    }

    if (error) {
      setMessage("⚠️ Please fill all required fields correctly");
      return;
    }

    try {
      const res = await axios.post("http://localhost:5000/api/login", {
        email,
        password,
      });
      setMessage("✅ " + res.data.message);
    } catch (err) {
      setMessage("❌ Invalid email or password");
    }
  };

  return (
    <div style={pageStyle}>
      <div
        style={cardStyle}
        onMouseEnter={(e) => {
          e.currentTarget.style.transform =
            "rotateX(6deg) rotateY(6deg) scale(1.02)";
          e.currentTarget.style.boxShadow =
            "0 30px 60px rgba(0,0,0,0.35)";
        }}
        onMouseLeave={(e) => {
          e.currentTarget.style.transform =
            "rotateX(0deg) rotateY(0deg) scale(1)";
          e.currentTarget.style.boxShadow =
            "0 20px 40px rgba(0,0,0,0.3)";
        }}
      >
        <div style={{ textAlign: "center", fontSize: "42px" }}>👤</div>

        <h2 style={{ textAlign: "center", marginBottom: "20px" }}>
          Login
        </h2>

        {/* Email */}
        <label>
          Email <span style={{ color: "red" }}>*</span>
        </label>
        <input
          type="email"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          style={{
            ...inputStyle,
            border: emailError ? "2px solid red" : "1px solid #ccc",
          }}
        />

        {/* Password */}
        <label>
          Password <span style={{ color: "red" }}>*</span>
        </label>
        <div style={{ position: "relative" }}>
          <input
            type={showPassword ? "text" : "password"}
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            style={{
              ...inputStyle,
              border: passwordError ? "2px solid red" : "1px solid #ccc",
            }}
          />
          <span
            onClick={() => setShowPassword(!showPassword)}
            style={eyeStyle}
          >
            {showPassword ? "🙈" : "👁️"}
          </span>
        </div>

        <p style={noteStyle}>
          ⚠️ <b>Important:</b> Password must be exactly <b>6 characters</b>
        </p>

        {/* Remember Me */}
        <div style={{ display: "flex", alignItems: "center", margin: "10px 0" }}>
          <input
            type="checkbox"
            checked={remember}
            onChange={() => setRemember(!remember)}
          />
          <span style={{ marginLeft: "8px" }}>Remember me</span>
        </div>

        <button
          style={buttonStyle}
          onMouseDown={(e) =>
            (e.currentTarget.style.transform = "translateY(4px)")
          }
          onMouseUp={(e) =>
            (e.currentTarget.style.transform = "translateY(0)")
          }
          onClick={handleLogin}
        >
          Login
        </button>

        {message && (
          <p
            style={{
              textAlign: "center",
              marginTop: "12px",
              color: message.includes("✅") ? "green" : "red",
            }}
          >
            {message}
          </p>
        )}

        <p style={{ textAlign: "center", marginTop: "15px" }}>
          <a href="#">Forgot password?</a>
        </p>

        <hr />

        <p style={{ textAlign: "center", fontSize: "12px", color: "#666" }}>
          © 2026 Login App
        </p>
      </div>
    </div>
  );
}

/* ===== STYLES ===== */

const pageStyle = {
  minHeight: "100vh",
  display: "flex",
  justifyContent: "center",
  alignItems: "center",
  background: "linear-gradient(135deg, #7b2ff7, #2b7cff)",
  padding: "20px",
};

const cardStyle = {
  width: "100%",
  maxWidth: "420px",
  padding: "30px",
  background: "white",
  borderRadius: "16px",
  boxShadow: "0 20px 40px rgba(0,0,0,0.3)",
  transition: "all 0.3s ease",
  transformStyle: "preserve-3d",
};

const inputStyle = {
  width: "100%",
  padding: "10px",
  margin: "6px 0 12px",
  borderRadius: "6px",
  boxSizing: "border-box",
  boxShadow: "inset 0 2px 4px rgba(0,0,0,0.15)",
  outline: "none",
};

const buttonStyle = {
  width: "100%",
  padding: "12px",
  background: "linear-gradient(180deg, #3b8dff, #2b7cff)",
  color: "white",
  border: "none",
  borderRadius: "8px",
  cursor: "pointer",
  marginTop: "10px",
  boxShadow: "0 6px 0 #1f5fcc, 0 10px 20px rgba(0,0,0,0.25)",
  transition: "all 0.1s ease",
};

const eyeStyle = {
  position: "absolute",
  right: "10px",
  top: "12px",
  cursor: "pointer",
};

const noteStyle = {
  fontSize: "13px",
  color: "#555",
  marginBottom: "10px",
};

export default App;