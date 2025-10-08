import React, { useState, useEffect } from "react";
import { BookMarked } from "lucide-react";
import { Link } from "react-router-dom";

const LandingPage = () => {
  // Theme state management
  const [theme, setTheme] = useState("light");

  // Detect theme preference
  useEffect(() => {
    const savedTheme = localStorage.getItem("theme");
    const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
    if (savedTheme) {
      setTheme(savedTheme);
    } else if (prefersDark) {
      setTheme("dark");
    }
  }, []);

  // Apply theme class
  useEffect(() => {
    if (theme === "dark") {
      document.documentElement.classList.add("dark");
      localStorage.setItem("theme", "dark");
    } else {
      document.documentElement.classList.remove("dark");
      localStorage.setItem("theme", "light");
    }
  }, [theme]);

  return (
    <div className="font-sans bg-gray-100 dark:bg-[#0d0d0d] min-h-screen flex flex-col transition-colors duration-300">
      {/* Header */}
      <header className="bg-white/80 dark:bg-[#121212]/80 backdrop-blur-sm shadow-md sticky top-0 z-50 border-b border-gray-200 dark:border-gray-800 transition-colors duration-300">
        <nav className="container mx-auto px-6 py-4 flex justify-between items-center">
          <div className="flex items-center space-x-2">
            <div className="bg-blue-600 dark:bg-blue-500 p-2 rounded-lg">
              <BookMarked className="text-white" />
            </div>
            <Link 
                to="/"
                className="text-2xl font-bold text-gray-900 dark:text-gray-100">
              Academia Hub
            </Link>
          </div>
          <div className="flex items-center space-x-4">
            <Link
                to="/login"
                className="bg-blue-600 dark:bg-blue-500 text-white px-4 py-2 rounded-lg hover:bg-blue-700 dark:hover:bg-blue-600 transition-colors font-medium shadow-sm"
            >
                Login
            </Link>
          </div>
        </nav>
      </header>

      {/* Hero Section */}
      <main className="flex-grow flex items-center justify-center container mx-auto px-6 py-16">
        <section className="text-center max-w-4xl mx-auto">
          <h2 className="text-4xl md:text-6xl font-extrabold text-gray-900 dark:text-gray-100 mb-6 leading-tight">
            All Your Academic Resources,{" "}
            <span className="text-blue-600 dark:text-blue-400">Simplified</span>.
          </h2>
          <p className="text-lg md:text-xl text-gray-700 dark:text-gray-400 mb-10">
            Access comprehensive class notes, previous year questions (PYQs), and essential study materials in one central hub. Built by students, for students.
          </p>
          <div className="flex flex-col md:flex-row justify-center gap-4">
            <Link
                to="/signup"
                className="bg-blue-600 dark:bg-blue-500 text-white font-bold py-3 px-10 rounded-full hover:bg-blue-700 dark:hover:bg-blue-600 transition-transform hover:scale-105 shadow-lg"
            >
                Get Started
            </Link>

          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="text-center py-6 border-t border-gray-200 dark:border-gray-800 text-gray-600 dark:text-gray-500 text-sm">
        © {new Date().getFullYear()} Academia Hub. All rights reserved.
      </footer>
    </div>
  );
};

export default LandingPage;
