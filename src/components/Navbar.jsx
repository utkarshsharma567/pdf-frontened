import React from "react";

const Navbar = ({ darkMode, toggleDarkMode }) => {
  return (
    <div className={darkMode ? "bg-gray-800 text-white shadow-lg relative" : "bg-white text-gray-700 shadow relative"}>
      
      {/* Dark Mode Button */}
      <button
        onClick={toggleDarkMode}
        className="absolute top-4 right-4 px-4 py-2 bg-gray-300 dark:bg-gray-700 text-gray-800 dark:text-white rounded"
      >
        {darkMode ? "Light Mode" : "Dark Mode"}
      </button>

      {/* Centered Content */}
      <div className="flex flex-col items-center justify-center min-h-[150px] p-5 space-y-2 ">
        <div className="text-3xl font-bold flex items-center">
          <span className="text-xl mr-2">📄➡️📕</span> Word to PDF
        </div>
        <div className="text-xl">
          The best word to PDF converter online
        </div>
      </div>
    </div>
  );
};

export default Navbar;
