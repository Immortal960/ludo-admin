import React from "react";
import { useNavigate } from "react-router-dom";


export default function Header() {
  const navigate = useNavigate();

  const handleProfileClick = () => {
    navigate("/profile"); // or open a dropdown later if you want
  };

  return (
    <header className="header">
      <div className="header-left">
        <div className="logo-circle">AP</div>
        <h2 className="header-title">
          Admin Panel
        </h2>
      </div>

      <div className="header-right">
        <div className="profile-circle" onClick={handleProfileClick}>
          A
        </div>
      </div>
    </header>
  );
}
