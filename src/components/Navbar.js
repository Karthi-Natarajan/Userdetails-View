import React from "react";
import { Navbar, Container, Button } from "react-bootstrap";

const NavbarComponent = ({ darkMode, setDarkMode }) => {
  return (
    <Navbar
      expand="lg"
      variant={darkMode ? "dark" : "light"}
      className={`custom-navbar ${darkMode ? "navbar-dark" : "navbar-light"}`}
    >
      <Container className="justify-content-between">
        <Navbar.Brand
          className="fw-bold neon-text"
          style={{
            color: darkMode ? "#e0aaff" : "#5a189a",
            fontSize: "1.5rem",
            textShadow: darkMode
              ? "0 0 10px #c77dff, 0 0 20px #9d4edd"
              : "0 0 8px #d0b0ff",
          }}
        >
          User Dashboard
        </Navbar.Brand>
        <Button
          onClick={() => setDarkMode(!darkMode)}
          style={{
            background: darkMode
              ? "linear-gradient(90deg, #9d4edd, #5a189a)"
              : "linear-gradient(90deg, #a855f7, #d8b4fe)",
            border: "none",
            borderRadius: "20px",
            padding: "8px 20px",
          }}
        >
          {darkMode ? "Light Mode ☀️" : "Dark Mode 🌙"}
        </Button>
      </Container>
    </Navbar>
  );
};

export default NavbarComponent;
