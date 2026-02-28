import axios from "axios";
import React, { useEffect, useState } from "react";

const Hero = ({ setBlogs, getAllBlogs }) => {
  const [input, setInput] = useState("");

  const getSearchResult = async () => {
    if (!input.trim()) {
      // When search is cleared, restore all blogs
      getAllBlogs();
      return;
    }

    try {
      const res = await axios.get(
        `http://localhost:3000/blog/search?query=${input}`,
      );

      console.log(res.data.blog);
      setBlogs(res.data.blog);
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    const timer = setTimeout(() => {
      getSearchResult();
    }, 500); // Debounce: wait 500ms after user stops typing

    return () => clearTimeout(timer);
  }, [input]);
  
  return (
    <div className="w-full py-16 bg-white border-b border-gray-200 flex flex-col items-center justify-center">
      <h1 className="text-4xl font-semibold text-gray-800 mb-3">
        Explore the World
      </h1>
      <p className="text-gray-600 mb-2">
        Discover inspiring travel stories from adventurers worldwide
      </p>
      <p className="text-gray-500 text-sm mb-6">
        Adventures • Destinations • Experiences
      </p>
      <div className="w-full max-w-md px-4">
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Search blogs..."
          className="w-full border border-gray-300 py-3 px-6 rounded-md focus:outline-none focus:ring-2 focus:ring-gray-800 focus:border-transparent"
        />
      </div>
    </div>
  );
};

export default Hero;
