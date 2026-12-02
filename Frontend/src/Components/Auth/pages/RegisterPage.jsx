
import Header from "../../layouts/Header";
import Footer from "../../layouts/Footer";
import RegisterForm from "../register";
import axios from "axios";
import { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function RegisterPage() {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState([]);
  const navigate = useNavigate();

  const handleRegister = async (data) => {
    console.log("Register data:", data);
    setError('')
    setLoading(true);
    try {
      console.log("Sending request to Laravel...");

      const response = await axios.post(
        "http://127.0.0.1:8000/api/Register",
        data,
        {
          headers: {
            Accept: "application/json",
            "Content-Type": "application/json",
          },
        }
      );

      console.log("Laravel response:", response.data);

      if (response.data.access_token) {
        localStorage.setItem("token", response.data.access_token);
        navigate("/");
      }

    } catch (err) {
      console.error("Register Error:", err);

      console.log("Status:", err.response?.status);
      console.log("Response:", err.response?.data);

      if (err.response?.data?.errors) {
        const validationErrors = Object.values(
          err.response.data.errors
        ).flat();

        setError(validationErrors);
      } else {
        setError([
          err.response?.data?.message || "Une erreur est survenue."
        ]);
      }

    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex min-h-screen flex-col bg-white">
      <Header />

      <main className="flex flex-1 items-center justify-center px-5 pt-24 pb-12">
        <RegisterForm
          onSubmit={handleRegister}
          onGoogle={() => console.log("Google register")}
          onGithub={() => console.log("Github register")}
        />
      </main>

      <Footer />
    </div>
  );
}
