import React from "react";

const Card = ({ blogData }) => {
  console.log(blogData);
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
  console.log(hashTags);
  return (
    <div
      data-id={_id}
      key={_id}
      className="w-80 bg-white rounded-xl overflow-hidden shadow-md hover:shadow-lg transition-shadow cursor-pointer"
    >
      <div
        className="w-full h-40 flex flex-col justify-between overflow-hidden bg-center bg-cover px-4 py-3 text-white"
        style={{ backgroundImage: `url(${banner})` }}
      >
        <div className="flex justify-between">
          <p className="font-semibold text-sm bg-gray-800/70 px-2 py-1 rounded">
            {category}
          </p>
          <p className="bg-white/20 px-2 py-1 rounded">💖</p>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-full bg-gray-800 flex items-center justify-center text-sm  font-semibold capitalize">
            {author.userName.split("")[0]}
          </div>
          <p className="font-medium text-sm">{author.userName}</p>
        </div>
      </div>
      <div className="p-4 flex flex-col gap-2">
        <h3 className="capitalize text-lg font-semibold text-gray-800">
          {heading}
        </h3>
        <p className="line-clamp-2 text-gray-600 text-sm">{content}</p>
        <div className="flex flex-wrap gap-3 mt-2">
          {hashTags.map((tag, i) => {
            return (
              <p
                key={i}
                className="bg-gray-100 text-gray-600 text-xs rounded px-2 py-1"
              >
                {tag}
              </p>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default Card;
