import { NavLink } from "react-router-dom";

function Header() {
  return (
    <header
      style={{
        padding: "16px",
        borderBottom: "1px solid #ccc"
      }}
    >
      <h2>CineRate</h2>

      <nav style={{ display: "flex", gap: "16px", marginTop: "10px" }}>
        <NavLink
          to="/"
          style={({ isActive }) => ({
            color: isActive ? "blue" : "black",
            textDecoration: "none",
            fontWeight: isActive ? "bold" : "normal"
          })}
        >
          Home
        </NavLink>

        <NavLink
          to="/movies"
          style={({ isActive }) => ({
            color: isActive ? "blue" : "black",
            textDecoration: "none"
          })}
        >
          Movies
        </NavLink>

        <NavLink
          to="/profile"
          style={({ isActive }) => ({
            color: isActive ? "blue" : "black",
            textDecoration: "none"
          })}
        >
          Profile
        </NavLink>
      </nav>
    </header>
  );
}

export default Header;
