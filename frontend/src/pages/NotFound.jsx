import { Link } from "react-router-dom";
import PageNotFoundImage from "../assets/404.png";
import { ArrowLeft } from "lucide-react";

const NotFound = () => {
  return (
    <div className="min-h-screen bg-gray-50 flex flex-col items-center justify-center px-4 py-16">
      <div className="max-w-md w-full text-center flex flex-col items-center">
        {/* You can adjust the image size using Tailwind classes like w-64, w-80, or w-full */}
        <img
          src={PageNotFoundImage}
          alt="404 Page Not Found"
          className="w-full max-w-75 h-auto mb-8 rounded-lg shadow-sm object-cover"
        />

        <h1 className="text-4xl font-bold text-gray-900 mb-4 tracking-tight">
          Oops! Page Not Found
        </h1>

        <p className="text-lg text-gray-600 mb-8">
          The page you are looking for might have been removed, had its name
          changed, or is temporarily unavailable.
        </p>

        <Link
          to="/"
          className="flex items-center gap-2 px-6 py-3 bg-gray-900 text-white font-medium rounded-lg hover:bg-gray-800 transition-all duration-200 shadow-md hover:shadow-lg"
        >
          <ArrowLeft size={20} />
          <span>Back to Home</span>
        </Link>
      </div>
    </div>
  );
};

export default NotFound;
