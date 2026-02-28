import axios from "axios";
import React, { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import Loader from "../components/Loader";

const Blog = () => {
  const navigate = useNavigate();
  const { id } = useParams();

  const [blog, setBlog] = useState(null);
  const [user, setUser] = useState(null);

  const SERVER_URL = import.meta.env.VITE_SERVER_DOMAIN;

  const getBlogs = async () => {
    try {
      const res = await axios.get(`${SERVER_URL}/blog/${id}`);
      setBlog(res.data.blog);
    } catch (error) {
      console.error("Error fetching blog details:", error?.message);
    }
  };

  const getUser = async () => {
    try {
      const res = await axios.get(`${SERVER_URL}/user/me`, {
        withCredentials: true,
      });
      if (res.data.success) {
        setUser(res.data.user);
      }
    } catch (error) {
      if (error.response && error.response.status === 401) {
        console.log("User not logged in");
      } else {
        console.error("Error fetching user:", error);
      }
    }
  };

  const handleDelete = async () => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this blog?",
    );

    if (!confirmDelete) return;

    try {
      await axios.delete(`${SERVER_URL}/blog/delete/${id}`, {
        withCredentials: true,
      });
      navigate("/");
    } catch (error) {
      console.error("Error deleting blog:", error);
      alert("Failed to delete blog. Please try again.");
    }
  };

  useEffect(() => {
    getBlogs();
    getUser();
  }, []);

  if (!blog) {
    return <Loader />;
  }

  const {
    heading,
    content,
    author,
    banner,
    hashTags,
    blogInfo: { likeCount },
    createdAt,
  } = blog;

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Navbar */}
      <nav className="w-full h-16 px-6 bg-white border-b border-gray-200 flex items-center">
        <span
          onClick={() => navigate("/")}
          className="text-gray-500 hover:text-gray-800 cursor-pointer mr-2"
        >
          Home
        </span>
        <span className="text-gray-400 mr-2">/</span>
        <span className="text-gray-800 font-medium truncate">{heading}</span>
      </nav>

      {/* Content Container */}
      <div className="max-w-3xl mx-auto px-4 py-8">
        {/* Banner */}
        <div
          className="w-full h-80 bg-cover bg-center rounded-lg mb-8"
          style={{ backgroundImage: `url(${banner})` }}
        />

        {/* Heading */}
        <h1 className="text-4xl font-bold text-gray-800 mb-4">{heading}</h1>

        {/* Author & Date */}
        <div className="flex items-center justify-between text-gray-500 text-sm mb-8">
          <div className="flex items-center gap-2">
            <span className="capitalize font-semibold">
              by {author?.userName}
            </span>
            <span>•</span>
            <span>{new Date(createdAt).toLocaleDateString()}</span>
          </div>
          <span className="">
            {/* <span className="capitalize font-semibold px-2">
              💖 {likeCount}
            </span> */}
            {user?._id === author?._id && (
              <>
                <span
                  onClick={() => navigate(`/editor/${id}`)}
                  className="capitalize font-semibold px-2 text-blue-500 text-sm cursor-pointer hover:text-blue-700transition-colors"
                >
                  Edit
                </span>
                <span
                  onClick={handleDelete}
                  className="capitalize font-semibold px-2 text-red-500 text-sm cursor-pointer hover:text-red-700 transition-colors"
                >
                  Delete
                </span>
              </>
            )}
          </span>
        </div>

        {/* Content */}
        <div className="prose prose-gray max-w-none">
          {content?.split("\n\n").map((paragraph, index) => (
            <p key={index} className="text-gray-700 leading-relaxed mb-4">
              {paragraph}
            </p>
          ))}
        </div>

        {/* Tags */}
        <div className="flex gap-2 mt-8 pt-6 border-t border-gray-200">
          {hashTags?.map((tag, index) => (
            <span
              key={index}
              className="px-3 py-1 bg-gray-100 text-gray-600 text-sm rounded-md"
            >
              {tag}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Blog;
