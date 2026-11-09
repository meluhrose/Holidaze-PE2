import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import HomePage from "../pages/HomePage";
import VenueListPage from "../pages/VenueListPage";

export default function AppRoutes() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/venues" element={<VenueListPage />} />
      </Routes>
    </Router>
  );
}