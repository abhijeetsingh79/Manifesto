import { Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function UserMenu() {
  const { user, firstName, logout } = useAuth();

  if (!user) {
    return (
      <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
        <Link to="/signup" className="nav-link">Sign up</Link>
        <Link to="/logIn" className="sign-in-button">Login</Link>
      </div>
    );
  }

  return (
    <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
      <Link to="/my-votes" style={{ fontWeight: 600, color: "var(--text)", textDecoration: "none" }}>
        Hi, {firstName}
      </Link>
      <button
        onClick={logout}
        style={{
          padding: "6px 14px",
          borderRadius: 8,
          border: "1px solid var(--border)",
          background: "transparent",
          color: "var(--text)",
          cursor: "pointer",
          fontFamily: "inherit",
        }}
      >
        Logout
      </button>
    </div>
  );
}
