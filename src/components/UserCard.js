import React from "react";
import { Card, Button } from "react-bootstrap";

const UserCard = ({ user, onViewDetails, theme }) => {
  const avatarUrl = `https://api.dicebear.com/7.x/bottts-neutral/svg?seed=${user.username}`;

  return (
    <Card
      className={`mb-4 user-card ${theme}`}
      style={{
        boxShadow: theme === "light" ? "0 4px 15px rgba(0,0,0,0.1)" : "0 4px 20px rgba(255,255,255,0.1)",
        borderRadius: "15px",
        transition: "transform 0.3s ease, box-shadow 0.3s ease",
      }}
      onMouseEnter={(e) => (e.currentTarget.style.transform = "scale(1.03)")}
      onMouseLeave={(e) => (e.currentTarget.style.transform = "scale(1)")}
    >
      <Card.Img
        variant="top"
        src={avatarUrl}
        alt={user.name}
        style={{
          width: "120px",
          height: "120px",
          borderRadius: "50%",
          objectFit: "cover",
          margin: "15px auto 0",
        }}
      />
      <Card.Body className="text-center">
        <Card.Title>{user.name}</Card.Title>
        <Card.Text>@{user.username}</Card.Text>
        <Button
          variant={theme === "light" ? "outline-dark" : "outline-light"}
          onClick={onViewDetails}
        >
          View Details
        </Button>
      </Card.Body>
    </Card>
  );
};

export default UserCard;
