import { NavLink, useNavigate } from "react-router-dom";
import { useAuth } from "../hooks/useAuth";

export default function Navbar() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  async function handleLogout() {
    await logout();
    navigate("/login");
  }

  return (
    <nav className="navbar">
      <NavLink to="/" className="navbar-brand">
        <div className="logo-wrap">💧</div>
        AquaTrack
      </NavLink>

      <div className="navbar-links">
        <NavLink to="/" end>🏠 <span>Home</span></NavLink>
        <NavLink to="/report">📝 <span>Report</span></NavLink>
        <NavLink to="/map">🗺️ <span>Map</span></NavLink>
        {user && <NavLink to="/admin">⚙️ <span>Admin</span></NavLink>}
        {user ? (
          <button className="btn btn-outline" onClick={handleLogout} style={{ marginLeft:8, padding:"8px 18px", fontSize:13 }}>
            Logout
          </button>
        ) : (
          <NavLink to="/login" style={{ textDecoration:"none" }}>
            <button className="btn btn-primary" style={{ marginLeft:8, padding:"8px 20px", fontSize:13 }}>
              Admin Login
            </button>
          </NavLink>
        )}
      </div>
    </nav>
  );
}
