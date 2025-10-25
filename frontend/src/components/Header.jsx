import React from "react";
import { BookMarked, Search, Bell, User } from "lucide-react";
import { Link } from "react-router-dom";

const Header = ({ query, setQuery }) => {
    return (
        <header className="bg-white/80 dark:bg-[#121212]/80 shadow sticky top-0 z-40 border-b border-gray-200 dark:border-gray-800">
            <div className="container mx-auto px-6 py-4 flex items-center justify-between">
                <div className="flex items-center gap-3">
                    <div className="bg-blue-600 dark:bg-blue-500 p-2 rounded-lg">
                        <BookMarked className="text-white" />
                    </div>
                    <h1 className="text-2xl font-bold text-gray-900 dark:text-gray-100">Academia Hub</h1>
                </div>

                <div className="flex items-center gap-3">
                    <div className="relative hidden sm:block sm:w-64 md:w-80">
                        <input
                            value={query}
                            onChange={(e) => setQuery(e.target.value)}
                            placeholder="Search communities or institute..."
                            className="w-full pl-9 pr-3 py-2 rounded-lg bg-gray-50 dark:bg-[#1a1a1a] border border-gray-200 dark:border-gray-800 focus:outline-none focus:ring-2 focus:ring-blue-500 transition"
                        />
                        <Search className="absolute left-3 top-2.5 text-gray-400" size={16} />
                    </div>

                    <button className="p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-[#161616]">
                        <Bell />
                    </button>

                    <Link
                        to="/profile"
                        className="p-2 rounded-full bg-gray-100 dark:bg-[#525252] hover:bg-gray-200 dark:hover:bg-[#1a1a1a]"
                        aria-label="Profile"
                    >
                        <User size={18} className="text-gray-700 dark:text-gray-200" />
                    </Link>
                </div>
            </div>
        </header>
    );
}

export default Header;