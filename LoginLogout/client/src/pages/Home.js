import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useSelector } from "react-redux";

function Home() {
  const navigate = useNavigate();
  const { user } = useSelector((state) => state.user);

  return (
    <div className="main">

      <Link className="anchor mx-3" to="/profile">
        {user?.name}
      </Link>
      <div
        className={`d-flex menu-item `}
        onClick={() => {
          localStorage.clear();
          navigate("/login");
        }}
      >
        <i className="ri-logout-circle-line"></i>
        <Link to="/login">Logout</Link>
      </div>
    </div>
  );
}

export default Home;
