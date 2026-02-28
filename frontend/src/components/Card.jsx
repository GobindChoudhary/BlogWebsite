import React from "react";
import { Heart, User } from "lucide-react";

const Card = ({ blogData }) => {
  const {
    category,
    heading,
    content,
    author,
    banner,
    blogInfo,
    hashTags,
    _id,
  } = blogData;

  return (
    <div
      data-id={_id}
      key={_id}
      className="w-full bg-white rounded-xl overflow-hidden shadow-md hover:shadow-xl transition-all duration-300 cursor-pointer transform hover:-translate-y-1"
    >
      <div
        className="w-full h-48 sm:h-52 flex flex-col justify-between overflow-hidden bg-center bg-cover px-4 py-3 text-white relative"
        style={{ backgroundImage: `url(${banner})` }}
      >
        {/* Overlay for better text visibility */}
        <div className="absolute inset-0 bg-linear-to-b from-black/30 to-black/60"></div>

        <div className="flex justify-between relative z-10">
          <span className="font-semibold text-xs sm:text-sm bg-gray-900/80 backdrop-blur-sm px-3 py-1.5 rounded-full capitalize">
            {category}
          </span>
          {/* <button className="bg-white/20 backdrop-blur-sm px-2.5 py-1.5 rounded-full hover:bg-white/30 transition-colors">
            <Heart size={16} className="text-white" />
          </button> */}
        </div>

        <div className="flex items-center gap-2 relative z-10">
          <div className="w-9 h-9 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center text-sm font-bold capitalize border-2 border-white/40">
            {author.userName.split("")[0]}
          </div>
          <p className="font-semibold text-sm sm:text-base drop-shadow-lg">
            {author.userName}
          </p>
        </div>
      </div>

      <div className="p-4 sm:p-5 flex flex-col gap-2.5">
        <h3 className="capitalize text-lg sm:text-xl font-bold text-gray-900 line-clamp-2 leading-tight">
          {heading}
        </h3>
        <p className="line-clamp-2 text-gray-600 text-sm sm:text-base leading-relaxed">
          {content}
        </p>

        {hashTags && hashTags.length > 0 && (
          <div className="flex flex-wrap gap-2 mt-2">
            {hashTags.map((tag, i) => {
              return (
                <span
                  key={i}
                  className="bg-gray-100 text-gray-700 text-xs sm:text-sm rounded-full px-3 py-1 font-medium hover:bg-gray-200 transition-colors"
                >
                  #{tag}
                </span>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
};

export default Card;
