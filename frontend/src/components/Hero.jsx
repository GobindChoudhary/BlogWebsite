import React from "react";

const Hero = () => {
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
          placeholder="Search blogs..."
          className="w-full border border-gray-300 py-3 px-6 rounded-md focus:outline-none focus:ring-2 focus:ring-gray-800 focus:border-transparent"
        />
      </div>
    </div>
  );
};

export default Hero;
