// src/App.jsx
// Main app component — sets up routing between pages

import { BrowserRouter, Routes, Route } from "react-router-dom";
import { AuthProvider } from "./hooks/useAuth";
import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import ReportPage from "./pages/ReportPage";
import MapPage from "./pages/MapPage";
import AdminDashboard from "./pages/AdminDashboard";
import LoginPage from "./pages/LoginPage";
import "./styles/global.css";

export default function App() {
  return (
    // AuthProvider makes login state available everywhere
    <AuthProvider>
      {/* BrowserRouter enables navigation between pages */}
      <BrowserRouter>
        <Routes>
          {/* Login page has no navbar */}
          <Route path="/login" element={<LoginPage />} />

          {/* All other pages share the navbar */}
          <Route
            path="/*"
            element={
              <>
                <Navbar />
                <Routes>
                  <Route path="/"       element={<Home />} />
                  <Route path="/report" element={<ReportPage />} />
                  <Route path="/map"    element={<MapPage />} />
                  <Route path="/admin"  element={<AdminDashboard />} />
                </Routes>
              </>
            }
          />
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  );
}
