import { lazy, Suspense } from "react";
import { Routes, Route } from "react-router-dom";
import HomePage from "./pages/HomePage";

//Add lazy-loaded pages
const VenueListPage = lazy(() => import("./pages/VenueListPage"));
const VenueDetailsPage = lazy(() => import("./pages/VenueDetailsPage"));
const About = lazy(() => import("./pages/AboutPage"));
const Login = lazy(() => import("./pages/auth/LoginPage"));
const Register = lazy(() => import("./pages/auth/RegisterPage"));

const CustomerDashboard = lazy(
  () => import("./pages/customer/CustomerDashboard"),
);

const ManagerDashboard = lazy(() => import("./pages/manager/ManagerDashboard"));

const BookingPage = lazy(() =>
  import("./pages/BookingPage").then((module) => ({
    default: module.BookingPage,
  })),
);

const CreateVenuePage = lazy(() => import("./pages/manager/CreateVenuePage"));

const EditVenuePage = lazy(() => import("./pages/manager/EditVenuePage"));

function App() {
  return (
    <Suspense
      fallback={
        <div
          className="d-flex flex-column align-items-center gap-3 py-5"
          role="status"
        >
          <div className="spinner-border text-accent" aria-hidden="true" />
          <p className="text-body-secondary mb-0">Loading page...</p>
        </div>
      }
    >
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
        <Route path="/create-venue" element={<CreateVenuePage />} />
        <Route path="/edit-venue/:id" element={<EditVenuePage />} />
      </Routes>
    </Suspense>
  );
}

export default App;
