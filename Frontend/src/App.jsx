import { Routes, Route, Navigate } from "react-router-dom";
import ExplorePage from "./Components/pages/ExplorePage";
import HomePage from "./Components/pages/HomePage";
export default function App() {
  return (
    <Routes>
      <Route path="/" element={<HomePage />} />
      <Route path="/explore" element={<ExplorePage />} />
    </Routes>
  );
}