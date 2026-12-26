import { useState } from "react";
import { useNavigate } from "react-router-dom";
import RegisterForm from "../register";
import AuthShell from "../AuthShell";
import api from "../../Api/axios";

export default function RegisterPage() {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState([]);
  const navigate = useNavigate();

  const handleRegister = async (data) => {
    setError("");
    setLoading(true);

    try {
      await api.post("/Register", data, {
        headers: {
          Accept: "application/json",
          "Content-Type": "application/json",
        },
      });

      navigate("/verify-email", {
        state: {
          email: data.email,
        },
      });
    } catch (err) {
      console.error("Register Error:", err);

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
      <RegisterForm
        loading={loading}
        error={error}
        onSubmit={handleRegister}
        onGoogle={() => console.log("Google register")}
        onGithub={() => console.log("Github register")}
      />
    </AuthShell>
  );
}
