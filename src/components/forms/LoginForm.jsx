import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { login } from "../../api/auth.api";
import { useAuth } from "../../auth/AuthContext";

const LoginForm = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const { setAuthData } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault(); // 🔥 REQUIRED

    console.log("Submitting login", email, password);

    try {
      const res = await login({ email, password });
      console.log("Login response:", res);
      
      // Store token and user data
      setAuthData(res);
      
      // Decode token to extract role
      const payload = JSON.parse(atob(res.access_token.split(".")[1]));
      const role = payload.role;
      console.log("User role:", role);
      
      // Redirect based on role
      if (role === "SYSTEM_ADMIN") {
        navigate("/system-admin");
      } else if (role === "HOSPITAL_ADMIN") {
        navigate("/hospital-admin");
      } else if (role === "RECEPTIONIST") {
        navigate("/receptionist");
      } else if (role === "DOCTOR") {
        navigate("/doctor");
      }
    } catch (err) {
      console.error("Login failed", err);
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      <input
        type="email"
        placeholder="Email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        required
      />

      <input
        type="password"
        placeholder="Password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
        required
      />

      <button type="submit">Login</button>
    </form>
  );
};

export default LoginForm;
