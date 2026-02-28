import axios from "axios";
import React, { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import Loader from "../components/Loader";

const Editor = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const [saving, setSaving] = useState(false);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [formData, setFormData] = useState({
    heading: "",
    content: "",
    banner: "",
    category: "",
    hashTags: "",
  });

  const SERVER_URL = import.meta.env.VITE_SERVER_DOMAIN;

  // Check if user is authenticated
  useEffect(() => {
    const checkAuth = async () => {
      try {
        const res = await axios.get(`${SERVER_URL}/user/me`, {
          withCredentials: true,
        });
        if (res.data.success) {
          setIsAuthenticated(true);
        } else {
          navigate("/login");
        }
      } catch (error) {
        // User is not logged in, redirect to login
        navigate("/login");
      }
    };
    checkAuth();
  }, [navigate, SERVER_URL]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);
    try {
      const hashTagsArray =
        typeof formData.hashTags === "string"
          ? formData.hashTags
              .split(",")
              .map((tag) => tag.trim())
              .filter((tag) => tag)
          : formData.hashTags; // If already an array from API

      const blogData = {
        heading: formData.heading,
        content: formData.content,
        banner: formData.banner,
        category: formData.category,
        hashTags: hashTagsArray,
      };

      if (id) {
        // Update existing blog
        await axios.put(`${SERVER_URL}/blog/update/${id}`, blogData, {
          withCredentials: true,
        });
        navigate(`/blog/${id}`);
      } else {
        // Create new blog
        const res = await axios.post(`${SERVER_URL}/blog/create`, blogData, {
          withCredentials: true,
        });
        navigate(`/blog/${res.data.blog._id}`);
      }
    } catch (error) {
      console.error("Error saving blog:", error);
      alert(
        error.response?.data?.message ||
          `Failed to ${id ? "update" : "create"} blog`,
      );
    } finally {
      setSaving(false);
    }
  };

  const getBlogData = async () => {
    try {
      const res = await axios.get(`${SERVER_URL}/blog/${id}`);
      const blog = res.data.blog;

      setFormData({
        heading: blog.heading || "",
        content: blog.content || "",
        banner: blog.banner || "",
        category: blog.category || "",
        hashTags: blog.hashTags ? blog.hashTags.join(", ") : "",
      });
    } catch (error) {
      console.error("Error fetching blog data:", error);
    }
  };

  useEffect(() => {
    if (id && isAuthenticated) {
      getBlogData();
    }
  }, [id, isAuthenticated]);

  // Don't render editor until authentication is checked
  if (!isAuthenticated) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <Loader message="Verifying authentication..." />
      </div>
    );
  }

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
        <span className="text-gray-800 font-medium">
          {id ? "Edit Blog" : "Create Blog"}
        </span>
      </nav>

      {/* Form Container */}
      <div className="max-w-3xl mx-auto px-4 py-8">
        <h1 className="text-3xl font-bold text-gray-800 mb-8">
          {id ? "Edit Blog" : "Create New Blog"}
        </h1>

        <form onSubmit={handleSubmit} className="flex flex-col gap-6">
          {/* Banner URL */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Banner URL
            </label>
            <input
              type="text"
              name="banner"
              value={formData.banner}
              onChange={handleChange}
              placeholder="Enter banner image URL"
              className="w-full px-4 py-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-gray-800 focus:border-transparent"
            />
            {formData.banner && (
              <div
                className="mt-4 w-full h-48 bg-cover bg-center rounded-lg"
                style={{ backgroundImage: `url(${formData.banner})` }}
              />
            )}
          </div>

          {/* Category */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Category *
            </label>
            <input
              type="text"
              name="category"
              value={formData.category}
              onChange={handleChange}
              placeholder="Enter category"
              required
              className="w-full px-4 py-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-gray-800 focus:border-transparent"
            />
          </div>

          {/* Heading */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Heading *
            </label>
            <input
              type="text"
              name="heading"
              value={formData.heading}
              onChange={handleChange}
              placeholder="Enter blog heading"
              required
              className="w-full px-4 py-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-gray-800 focus:border-transparent"
            />
          </div>

          {/* Content */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Content *
            </label>
            <textarea
              name="content"
              value={formData.content}
              onChange={handleChange}
              placeholder="Write your blog content..."
              rows={12}
              required
              className="w-full px-4 py-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-gray-800 focus:border-transparent resize-none"
            />
          </div>

          {/* Hash Tags */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Hash Tags (comma separated)
            </label>
            <input
              type="text"
              name="hashTags"
              value={formData.hashTags}
              onChange={handleChange}
              placeholder="tech, programming, web"
              className="w-full px-4 py-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-gray-800 focus:border-transparent"
            />
          </div>

          {/* Buttons */}
          <div className="flex gap-4 mt-4">
            <button
              type="button"
              onClick={() => navigate("/")}
              className="flex-1 py-3 border border-gray-300 text-gray-700 rounded-md hover:bg-gray-100 transition-colors"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={saving}
              className="flex-1 py-3 bg-gray-800 text-white rounded-md hover:bg-gray-900 transition-colors disabled:bg-gray-400"
            >
              {saving
                ? id
                  ? "Saving..."
                  : "Publishing..."
                : id
                  ? "Save Changes"
                  : "Publish Blog"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default Editor;
