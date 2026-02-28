import axios from "axios";
import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { PenSquare, LogIn, UserPlus, Menu, X } from "lucide-react";

const Navbar = () => {
  const SERVER_URL = import.meta.env.VITE_SERVER_DOMAIN;
  const navigate = useNavigate();
  const [auth, setAuth] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const getUser = async () => {
    try {
      const res = await axios.get(`${SERVER_URL}/user/me`, {
        withCredentials: true,
      });
      if (res.data.success) {
        setAuth(true);
      }
    } catch (error) {
      // User not authenticated
    }
  };

  useEffect(() => {
    getUser();
  }, [SERVER_URL]);
  return (
    <nav className="w-full h-16 px-4 sm:px-6 lg:px-8 bg-white border-b border-gray-200 flex items-center justify-between shadow-sm">
      <h1
        onClick={() => navigate("/")}
        className="text-xl sm:text-2xl font-bold text-gray-900 cursor-pointer hover:text-gray-700 transition-colors tracking-tight"
      >
        BlogBase
      </h1>

      {/* Desktop Navigation */}
      <div className="hidden md:flex">
        {auth ? (
          <button
            onClick={() => navigate("/editor")}
            className="flex items-center gap-2 px-4 py-2 bg-gray-900 text-white rounded-lg hover:bg-gray-800 transition-all duration-200 font-medium shadow-md hover:shadow-lg"
          >
            <PenSquare size={18} />
            <span>Create Blog</span>
          </button>
        ) : (
          <ul className="flex gap-4">
            <li
              onClick={() => navigate("/login")}
              className="flex items-center gap-2 px-4 py-2 text-gray-700 hover:text-gray-900 cursor-pointer font-medium transition-colors"
            >
              <LogIn size={18} />
              <span>Login</span>
            </li>
            <li
              onClick={() => navigate("/register")}
              className="flex items-center gap-2 px-4 py-2 bg-gray-900 text-white rounded-lg hover:bg-gray-800 transition-all duration-200 cursor-pointer font-medium shadow-md hover:shadow-lg"
            >
              <UserPlus size={18} />
              <span>Sign Up</span>
            </li>
          </ul>
        )}
      </div>

      {/* Mobile Menu Button */}
      <button
        onClick={() => setIsMenuOpen(!isMenuOpen)}
        className="md:hidden p-2 text-gray-700 hover:text-gray-900 transition-colors"
      >
        {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
      </button>

      {/* Mobile Menu */}
      {isMenuOpen && (
        <div className="absolute top-16 left-0 right-0 bg-white border-b border-gray-200 shadow-lg md:hidden z-50">
          <div className="flex flex-col p-4 gap-3">
            {auth ? (
              <button
                onClick={() => {
                  navigate("/editor");
                  setIsMenuOpen(false);
                }}
                className="flex items-center justify-center gap-2 px-4 py-3 bg-gray-900 text-white rounded-lg hover:bg-gray-800 transition-all font-medium"
              >
                <PenSquare size={18} />
                <span>Create Blog</span>
              </button>
            ) : (
              <>
                <button
                  onClick={() => {
                    navigate("/login");
                    setIsMenuOpen(false);
                  }}
                  className="flex items-center justify-center gap-2 px-4 py-3 text-gray-700 hover:bg-gray-100 rounded-lg transition-all font-medium"
                >
                  <LogIn size={18} />
                  <span>Login</span>
                </button>
                <button
                  onClick={() => {
                    navigate("/register");
                    setIsMenuOpen(false);
                  }}
                  className="flex items-center justify-center gap-2 px-4 py-3 bg-gray-900 text-white rounded-lg hover:bg-gray-800 transition-all font-medium"
                >
                  <UserPlus size={18} />
                  <span>Sign Up</span>
                </button>
              </>
            )}
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
