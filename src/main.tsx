import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter as Router } from "react-router-dom";
import "bootstrap/dist/css/bootstrap.min.css";
import "./styles/global.css";
import "./styles/utilities.css";
import "./styles/variables.css";
import App from "./App.tsx";
import "./styles/media.css";
import Navbar from './components/layout/Navbar.tsx';
import Footer from './components/layout/Footer.tsx';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <Router>
      <Navbar />
      <App />
      <Footer />
    </Router>
  </StrictMode>,
);
