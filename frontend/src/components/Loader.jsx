import React from "react";
import { Loader2 } from "lucide-react";

const Loader = ({ message = "Loading..." }) => {
  return (
    <div className="flex flex-col items-center justify-center min-h-[50vh] w-full gap-3">
      <Loader2 className="w-8 h-8 text-gray-900 animate-spin" />
      <p className="text-gray-600 font-medium animate-pulse">{message}</p>
    </div>
  );
};

export default Loader;
