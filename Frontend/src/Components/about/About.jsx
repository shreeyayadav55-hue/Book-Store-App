import React from "react";
import { Link } from "react-router-dom";

function About() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-base-200 px-4">
      <div className="w-full max-w-2xl bg-base-100 p-8 rounded-xl shadow-lg relative">

        <h2 className="text-3xl font-bold text-center mb-6">
          About Us
        </h2>

        <p className="text-gray-600 dark:text-gray-300 mb-4">
          Welcome to our Bookstore! 📚  
          We provide high-quality courses and books to help students grow
          their skills and achieve their goals.
        </p>

        <p className="text-gray-600 dark:text-gray-300 mb-4">
          Our mission is to make learning simple, affordable, and accessible
          for everyone.
        </p>

        <p className="text-gray-600 dark:text-gray-300 mb-6">
          Thank you for visiting our platform ❤️
        </p>

        {/* Back Button */}
        <div className="text-center">
          <Link
            to="/"
            className="bg-pink-500 hover:bg-pink-700 text-white px-6 py-2 rounded-lg duration-300"
          >
            ← Back to Home
          </Link>
        </div>

      </div>
    </div>
  );
}

export default About;