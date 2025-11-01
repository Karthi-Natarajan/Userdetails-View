import React from "react";
import "./UserDetails.css";

const UserDetails = ({ user, onBack, theme }) => {
  return (
    <div className={`user-details ${theme}`}>
      <div className="details-card animate-in">
        <button className="back-btn" onClick={onBack}>
          ⬅ Back
        </button>

        <img
          src={`https://api.dicebear.com/7.x/bottts/svg?seed=${user.username}`}
          alt={user.name}
          className="user-avatar-large"
        />

        <h2>{user.name}</h2>
        <p>
          <strong>Email:</strong> {user.email}
        </p>
        <p>
          <strong>Phone:</strong> {user.phone}
        </p>
        <p>
          <strong>Company:</strong> {user.company.name}
        </p>
        <p>
          <strong>Website:</strong> {user.website}
        </p>
        <p>
          <strong>Address:</strong> {user.address.city}, {user.address.street}
        </p>
      </div>
    </div>
  );
};

export default UserDetails;
