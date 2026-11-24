import VenueListPage from "./pages/VenueListPage";
import { Routes, Route } from "react-router-dom";
import VenueDetailsPage from "./pages/VenueDetailsPage";
import HomePage from "./pages/HomePage";
import About from "./pages/AboutPage";
import Login from "./pages/auth/LoginPage";
import Register from "./pages/auth/RegisterPage";
import CustomerDashboard from "./pages/customer/CustomerDashboard";
import ManagerDashboard from "./pages/manager/ManagerDashboard";
import { BookingPage } from "./pages/BookingPage";
import BookingConfirmationPage from "./pages/BookingConfirmation";
import CreateVenuePage from "./pages/manager/CreateVenuePage";
import EditVenuePage from "./pages/manager/EditVenuePage";

function App() {
  return (
    <Routes>
      <Route path="/" element={<HomePage />} />
      <Route path="/venues" element={<VenueListPage />} />
      <Route path="/venues/:id" element={<VenueDetailsPage />} />
      <Route path="/about" element={<About />} />
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />
      <Route path="/customerdashboard" element={<CustomerDashboard />} />
      <Route path="/managerdashboard" element={<ManagerDashboard />} />
      <Route path="/booking/:venueId" element={<BookingPage />} />
      <Route
        path="/booking/confirmation"
        element={<BookingConfirmationPage />}
      />
      <Route path="/create-venue" element={<CreateVenuePage />} />
      <Route path="/edit-venue/:id" element={<EditVenuePage />} />
    </Routes>
  );
}

export default App;
