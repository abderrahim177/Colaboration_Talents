import Header from "../../layouts/Header";
import Footer from "../../layouts/Footer";
import LoginForm from "../Login";
import { useNavigate } from "react-router-dom";
import { useState } from "react";
import axios from "axios";
export default function LoginPage() {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState([]);
  const navigate = useNavigate();
  const handleLogin = async (data) => {
    console.log("Register data:", data);
    setError('')
    setLoading(true);
    try {
      const response = await axios.post(
        "http://127.0.0.1:8000/api/login",
        data,
        {
          headers: {
            Accept: "application/json",
            "Content-Type": "application/json",
          },
        }
      );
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
        <LoginForm
          loading={loading}
          error = {error}
          onSubmit={handleLogin}
          onGoogle={() => console.log("Google login")}
          onGithub={() => console.log("Github login")}
        />
      </main>

      <Footer />
    </div>
  );
}