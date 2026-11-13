import VenueListPage from "./pages/VenueListPage";
import { Routes, Route } from "react-router-dom";
import VenueDetailsPage from "./pages/VenueDetailsPage";
import HomePage from "./pages/HomePage";
import About from "./pages/AboutPage";
import Login from "./pages/LoginPage";
import Register from "./pages/RegisterPage";
import CustomerDashboard from "./pages/CustomerDashboard";

function App() {
  return (
    <Routes>
      <Route path="/" element={<HomePage />} />
      <Route path="/venues" element={<VenueListPage />} />
      <Route path="/venues/:id" element={<VenueDetailsPage />} />
      <Route path="/about" element={<About />} />
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />
      <Route path="/dashboard" element={<CustomerDashboard />} />
      <Route path="/account" element={<CustomerDashboard />} />
    </Routes>
  );
}

export default App;