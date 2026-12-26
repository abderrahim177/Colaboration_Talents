import { Routes, Route } from "react-router-dom";
import ExplorePage from "./Components/pages/ExplorePage";
import HomePage from "./Components/pages/HomePage";
import AddSkills from "./Components/forms/AddSkills";
import FreelancerProfile from "./Components/pages/FreelancerProfile";
import LoginPage from "./Components/Auth/pages/LoginPage";
import RegisterPage from "./Components/Auth/pages/RegisterPage";
import VerifyEmailPage from "./Components/pages/VerifyEmailPage";

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<HomePage />} />
      <Route path="/freelancers" element={<ExplorePage />} />
      <Route path="/add-project" element={<AddSkills />} />
      <Route path="/freelancers/:id" element={<FreelancerProfile />} />
      <Route path="/login" element={<LoginPage />} />
      <Route path="/register" element={<RegisterPage />} />
      <Route path="/verify-email" element={<VerifyEmailPage />} />
    </Routes>
  );
}
