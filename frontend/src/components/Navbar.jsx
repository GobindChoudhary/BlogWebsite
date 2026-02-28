import axios from "axios";
import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

const Navbar = () => {
  const navigate = useNavigate();
  const [auth, setAuth] = useState(false);
  const getUser = async () => {
    try {
      const res = await axios.get(`http://localhost:3000/user/me`, {
        withCredentials: true,
      });
      console.log(res);
      if (res.data.success) {
        setAuth(true);
      }
    } catch (error) {
      console.log(error);
    }
  };
  console.log(auth);

  useEffect(() => {
    getUser();
  }, []);
  return (
    <nav className="w-full h-16 px-6 bg-white border-b border-gray-200 flex items-center justify-between">
      <h1
        onClick={() => navigate("/")}
        className="text-xl font-semibold text-gray-800 cursor-pointer"
      >
        BlogSpace
      </h1>
      {auth ? (
        <p onClick={() => navigate("/editor")}>Create blog</p>
      ) : (
        <ul className="flex gap-6">
          <li onClick={() => navigate("/login")}>Login</li>
          <li onClick={() => navigate("/register")}>Sign Up</li>
        </ul>
      )}
    </nav>
  );
};

export default Navbar;
