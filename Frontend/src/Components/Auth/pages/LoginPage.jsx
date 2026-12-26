import { useState } from "react";
import { useNavigate } from "react-router-dom";
import LoginForm from "../Login";
import AuthShell from "../AuthShell";
import api from "../../Api/axios";

export default function LoginPage() {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState([]);
  const navigate = useNavigate();

  const handleLogin = async (data) => {
    setError("");
    setLoading(true);

    try {
      const response = await api.post("/login", data, {
        headers: {
          Accept: "application/json",
          "Content-Type": "application/json",
        },
      });

      if (response.data.access_token) {
        localStorage.setItem("token", response.data.access_token);
        navigate("/");
      }
    } catch (err) {
      console.error("Login Error:", err);

      if (err.response?.data?.errors) {
        const validationErrors = Object.values(err.response.data.errors).flat();

        setError(validationErrors);
      } else {
        setError([err.response?.data?.message || "Une erreur est survenue."]);
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <AuthShell>
      <LoginForm
        loading={loading}
        error={error}
        onSubmit={handleLogin}
        onGoogle={() => console.log("Google login")}
        onGithub={() => console.log("Github login")}
      />
    </AuthShell>
  );
}
