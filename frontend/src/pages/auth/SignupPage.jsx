import React, { useState, useEffect } from "react";
import { BookMarked, Eye, EyeOff } from "lucide-react";
import { Link, useNavigate } from "react-router-dom";

const SignupPage = () => {
  const navigate = useNavigate();
  const [theme, setTheme] = useState("light");
  const [showPassword, setShowPassword] = useState(false);

  // email validation state
  const [email, setEmail] = useState("");
  const [emailError, setEmailError] = useState("");

  const validateEmail = (value) => {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(String(value).toLowerCase());
  };

  const handleEmailChange = (e) => {
    const val = e.target.value;
    setEmail(val);
    if (!val) setEmailError("Email is required.");
    else if (!validateEmail(val)) setEmailError("Enter a valid email address.");
    else setEmailError("");
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    // perform validation here (email/password etc.)
    try {
      // replace with real signup API call:
      // const res = await api.signup({ name, email, password });
      // if signup successful:
      localStorage.setItem("justRegistered", "true");
      navigate("/dashboard");
    } catch (err) {
      // show error to user
      console.error(err);
    }
  };

  // Detect user theme
  useEffect(() => {
    const savedTheme = localStorage.getItem("theme");
    const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
    if (savedTheme) setTheme(savedTheme);
    else if (prefersDark) setTheme("dark");
  }, []);

  // Apply theme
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
          <Link
            to="/login"
            className="bg-blue-600 dark:bg-blue-500 text-white px-4 py-2 rounded-lg hover:bg-blue-700 dark:hover:bg-blue-600 transition-colors font-medium shadow-sm"
          >
            Log In
          </Link>
        </nav>
      </header>

      {/* Signup Form */}
      <main className="flex-grow flex items-center justify-center container mx-auto px-6 py-16">
        <div className="bg-white dark:bg-[#121212] rounded-2xl shadow-lg p-8 md:p-10 max-w-md w-full border border-gray-200 dark:border-gray-800 transition-colors duration-300">
          <h2 className="text-3xl font-bold text-center text-gray-900 dark:text-gray-100 mb-8">
            Create Your Account
          </h2>

          <form className="space-y-5" onSubmit={handleSubmit}>
            <div>
              <label
                htmlFor="name"
                className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1"
              >
                Full Name
              </label>
              <input
                type="text"
                id="name"
                placeholder="Your Name"
                className="w-full px-4 py-2 border border-gray-300 dark:border-gray-700 rounded-lg bg-gray-50 dark:bg-[#1a1a1a] text-gray-900 dark:text-gray-100 focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200"
              />
            </div>

            <div>
              <label
                htmlFor="email"
                className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1"
              >
                Email Address
              </label>
              <input
                type="email"
                id="email"
                value={email}
                onChange={handleEmailChange}
                onBlur={() => {
                  if (!email) setEmailError("Email is required.");
                  else if (!validateEmail(email)) setEmailError("Enter a valid email address.");
                }}
                placeholder="you@example.com"
                className="w-full px-4 py-2 border border-gray-300 dark:border-gray-700 rounded-lg bg-gray-50 dark:bg-[#1a1a1a] text-gray-900 dark:text-gray-100 focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200"
              />
              {emailError && <p className="text-red-500 text-sm mt-1">{emailError}</p>}
            </div>

             <div className="relative">
              <label
                htmlFor="password"
                className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1"
              >
                Password
              </label>
              <input
                type={showPassword ? "text" : "password"}
                id="password"
                placeholder="••••••••"
                className="w-full px-4 py-2 pr-10 border border-gray-300 dark:border-gray-700 rounded-lg bg-gray-50 dark:bg-[#1a1a1a] text-gray-900 dark:text-gray-100 focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200"
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3 top-11 transform -translate-y-1/2 text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-300 focus:outline-none"
              >
                {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
              </button>
            </div>

            <button
              type="submit"
              disabled={!email || !!emailError}
              className={`w-full bg-blue-600 dark:bg-blue-500 text-white font-semibold py-3 rounded-lg hover:bg-blue-700 dark:hover:bg-blue-600 transition-all duration-200 shadow-md ${(!email || emailError) ? "opacity-60 cursor-not-allowed" : ""}`}
            >
              Sign Up
            </button>
          </form>

          <p className="text-center text-gray-600 dark:text-gray-400 text-sm mt-6">
            Already have an account?{" "}
            <Link
              to ="/login"
              className="text-blue-600 dark:text-blue-400 font-medium hover:underline"
            >
              Sign In
            </Link>
          </p>
        </div>
      </main>

      {/* Footer */}
      <footer className="text-center py-6 border-t border-gray-200 dark:border-gray-800 text-gray-600 dark:text-gray-500 text-sm">
        © {new Date().getFullYear()} Academia Hub. All rights reserved.
      </footer>
    </div>
  );
};

export default SignupPage;
