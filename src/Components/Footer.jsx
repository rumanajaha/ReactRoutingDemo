import { Link, NavLink } from "react-router-dom";

function Footer() {
  return (
    <footer
      style={{
        padding: "16px",
        borderTop: "1px solid #ccc",
        marginTop: "40px"
      }}
    >
      <p>Quick Links</p>

      <nav style={{ display: "flex", gap: "16px", marginTop: "8px" }}>
        {/* Normal Link */}
        <Link
          to="/"
          style={{ textDecoration: "none", color: "black" }}
        >
          Home
        </Link>

        {/* NavLink with active state */}
        <NavLink
          to="/contact"
          style={({ isActive }) => ({
            color: isActive ? "blue" : "black",
            textDecoration: "none"
          })}
        >
          Contact Us
        </NavLink>

        <NavLink
          to="/about"
          style={({ isActive }) => ({
            color: isActive ? "blue" : "black",
            textDecoration: "none"
          })}
        >
          About
        </NavLink>
      </nav>

      <p style={{ marginTop: "12px" }}>© 2026 CineRate</p>
    </footer>
  );
}

export default Footer;
