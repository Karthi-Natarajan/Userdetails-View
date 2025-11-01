import React, { useState, useEffect } from "react";
import SearchBar from "./components/SearchBar";
import UserCard from "./components/UserCard";
import UserDetails from "./components/UserDetails";
import "./App.css";

const App = () => {
  const [users, setUsers] = useState([]);
  const [filtered, setFiltered] = useState([]);
  const [selectedUser, setSelectedUser] = useState(null);
  const [theme, setTheme] = useState("light");

  useEffect(() => {
    fetch("https://jsonplaceholder.typicode.com/users")
      .then((res) => res.json())
      .then((data) => {
        setUsers(data);
        setFiltered(data);
      });
  }, []);

  const handleSearch = (query) => {
    const results = users.filter((user) =>
      user.name.toLowerCase().includes(query.toLowerCase())
    );
    setFiltered(results);
  };

  const toggleTheme = () => {
    setTheme(theme === "light" ? "dark" : "light");
  };

  // 🎆 Create floating particles dynamically
  useEffect(() => {
    const particleContainer = document.createElement("div");
    particleContainer.classList.add("particle-bg");

    for (let i = 0; i < 25; i++) {
      const particle = document.createElement("div");
      particle.classList.add("particle");
      particle.style.width = `${Math.random() * 6 + 3}px`;
      particle.style.height = particle.style.width;
      particle.style.top = `${Math.random() * 100}%`;
      particle.style.left = `${Math.random() * 100}%`;
      particle.style.animationDelay = `${Math.random() * 8}s`;
      particleContainer.appendChild(particle);
    }

    document.body.appendChild(particleContainer);
    return () => particleContainer.remove();
  }, []);

  return (
    <div className={`app ${theme}`}>
      {/* ✨ Animated Gradient Background */}
      <div className="animated-bg"></div>

      {/* 🌌 Glassmorphic Overlay (for depth) */}
      <div className="glass-card" style={{
        position: "absolute",
        top: 0,
        left: 0,
        width: "100%",
        height: "100%",
        zIndex: 0
      }}></div>

      <div className="container py-4" style={{ position: "relative", zIndex: 2 }}>
        <div className="d-flex justify-content-between align-items-center mb-4">
          <h2>Customer Directory</h2>
          <button className="theme-btn" onClick={toggleTheme}>
            {theme === "light" ? "🌙 Dark" : "☀️ Light"}
          </button>
        </div>

        {!selectedUser ? (
          <>
            <SearchBar onSearch={handleSearch} />
            <div className="card-grid">
              {filtered.map((user) => (
                <UserCard
                  key={user.id}
                  user={user}
                  onViewDetails={() => setSelectedUser(user)}
                  theme={theme}
                />
              ))}
            </div>
          </>
        ) : (
          <UserDetails
            user={selectedUser}
            onBack={() => setSelectedUser(null)}
            theme={theme}
          />
        )}
      </div>
    </div>
  );
};

export default App;
