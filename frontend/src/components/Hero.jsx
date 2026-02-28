import axios from "axios";
import React, { useEffect, useState } from "react";
import { Search } from "lucide-react";

const Hero = ({ setBlogs, getAllBlogs }) => {
  const [input, setInput] = useState("");
  const SERVER_URL = import.meta.env.VITE_SERVER_DOMAIN;

  const getSearchResult = async () => {
    if (!input.trim()) {
      // When search is cleared, restore all blogs
      getAllBlogs();
      return;
    }

    try {
      const res = await axios.get(`${SERVER_URL}/blog/search?query=${input}`);

      setBlogs(res.data.blog);
    } catch (error) {
      console.error("Error fetching search results:", error);
    }
  };

  useEffect(() => {
    const timer = setTimeout(() => {
      getSearchResult();
    }, 500); // Debounce: wait 500ms after user stops typing

    return () => clearTimeout(timer);
  }, [input]);

  return (
    <div className="w-full py-12 sm:py-16 lg:py-20 bg-linear-to-br from-blue-50 via-indigo-50 to-purple-50 border-b border-gray-200 flex flex-col items-center justify-center px-4">
      <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 mb-3 sm:mb-4 text-center tracking-tight">
        Explore the World
      </h1>
      <p className="text-base sm:text-lg text-gray-700 mb-2 text-center font-medium">
        Discover inspiring travel stories from adventurers worldwide
      </p>
      <p className="text-sm sm:text-base text-gray-600 mb-6 sm:mb-8 text-center font-light">
        ✈️Adventures • ⛰️Destinations • 📷Experiences
      </p>
      <div className="w-full max-w-md lg:max-w-lg px-4">
        <div className="relative">
          <Search
            className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400"
            size={20}
          />
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Search blogs..."
            className="w-full border border-gray-300 py-3 pl-12 pr-6 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent shadow-sm hover:shadow-md transition-all font-medium text-gray-700 bg-white"
          />
        </div>
      </div>
    </div>
  );
};

export default Hero;
