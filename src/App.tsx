import VenueListPage from "./pages/VenueListPage";
import { Routes, Route } from "react-router-dom";
import VenueDetailsPage from "./pages/VenueDetailsPage";
import HomePage from "./pages/HomePage";

function App() {
  return (
    <Routes>
      <Route path="/" element={<HomePage />} />
      <Route path="/venues" element={<VenueListPage />} />
      <Route path="/venues/:id" element={<VenueDetailsPage />} />
    </Routes>
  );
}

export default App;