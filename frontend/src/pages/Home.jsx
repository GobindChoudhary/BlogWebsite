import React, { useEffect, useState } from "react";
import axios from "axios";
import Navbar from "../components/Navbar";
import Hero from "../components/Hero";
import Card from "../components/card";
import { useNavigate } from "react-router-dom";

const Home = () => {
  const navigate = useNavigate();
  const [blogs, setBlogs] = useState([]);

  const getAllBlogs = async () => {
    try {
      const res = await axios.get("http://localhost:3000/blog/all");

      console.log(res.data.blogs);
      setBlogs(res.data.blogs);
    } catch (error) {
      console.log(error);
    }
  };

  console.log(blogs);

  useEffect(() => {
    getAllBlogs();
  }, []);
  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      <Hero />
      <div className="max-w-6xl mx-auto px-4 py-8">
        <h2 className="text-xl font-semibold text-gray-800 mb-6">
          Latest Posts
        </h2>
        <div
          onClick={(e) => {
            const card = e.target.closest("[data-id]");

            if (card) {
              navigate(`/blog/${card.dataset.id}`);
            }
          }}
          className="flex flex-wrap gap-6"
        >
          {blogs.map((blog) => {
            return <Card blogData={blog} />;
          })}
        </div>
      </div>
    </div>
  );
};

export default Home;
