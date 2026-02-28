import React from "react";
import { useNavigate } from "react-router-dom";

const Navbar = () => {
  const navigate = useNavigate();

  return (
    <nav className="w-full h-16 px-6 bg-white border-b border-gray-200 flex items-center justify-between">
      <h1
        onClick={() => navigate("/")}
        className="text-xl font-semibold text-gray-800 cursor-pointer"
      >
        BlogSpace
      </h1>
      <ul className="flex gap-6">
        <li onClick={() => navigate("/login")}>Login</li>
        <li onClick={() => navigate("/register")}>Sign Up</li>
      </ul>
    </nav>
  );
};

export default Navbar;
