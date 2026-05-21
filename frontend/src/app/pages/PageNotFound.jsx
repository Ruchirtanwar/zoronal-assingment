import React from "react";
import { Link } from "react-router-dom";

const PageNotFound = () => {
  return (
    <div className="min-h-screen flex items-center justify-center bg-linear-to-br from-gray-900 via-black to-gray-800 px-6">

      <div className="text-center max-w-2xl">

        {/* 404 */}
        <h1 className="text-[120px] md:text-[180px] font-extrabold text-white opacity-90 leading-none">
          404
        </h1>

        {/* Heading */}
        <h2 className="text-3xl md:text-5xl font-bold text-white mt-4">
          Oops! Page Not Found
        </h2>

        {/* Description */}
        <p className="text-gray-400 mt-6 text-lg leading-relaxed">
          The page you are trying to access doesn’t exist
          or may have been moved somewhere else.
        </p>

        {/* Buttons */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mt-10">

          <Link to="/">
            <button className="px-8 py-3 rounded-xl bg-blue-600 text-white font-semibold hover:bg-blue-700 transition duration-300 shadow-lg">
              Go To Home
            </button>
          </Link>

          <button
            onClick={() => window.history.back()}
            className="px-8 py-3 rounded-xl border border-gray-500 text-gray-300 hover:bg-gray-800 transition duration-300"
          >
            Go Back
          </button>

        </div>

        {/* Decorative Glow */}
        <div className="mt-14 flex justify-center">
          <div className="w-40 h-40 bg-blue-500 opacity-20 blur-3xl rounded-full"></div>
        </div>

      </div>

    </div>
  );
};

export default PageNotFound;