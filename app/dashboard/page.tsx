"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";

interface User {
  name: string;
  email: string;
}

export default function Dashboard() {
  const [user, setUser] = useState<User | null>(null);
  const router = useRouter();

  useEffect(() => {
    const token = localStorage.getItem("token");
    const userData = localStorage.getItem("user");

    if (!token) {
      router.push("/login");
      return;
    }

    if (userData) setUser(JSON.parse(userData));
  }, []);

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    router.push("/login");
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-100 via-purple-100 to-pink-100">
      {/* Navbar */}
      <nav className="backdrop-blur-lg bg-white/70 border-b border-white/30 px-8 py-4 flex justify-between items-center shadow-sm">
        <h2 className="text-2xl font-extrabold bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent">
          Dashboard
        </h2>

        <div className="flex items-center gap-4">
          <span className="text-gray-700 font-medium">
            👋 {user?.name}
          </span>

          <button
            onClick={handleLogout}
            className="px-4 py-2 rounded-full bg-white text-gray-600 text-sm font-medium border border-gray-200 hover:bg-gray-100 transition"
          >
            Logout
          </button>
        </div>
      </nav>

      {/* Main content */}
      <div className="flex flex-col items-center justify-center mt-20">
        <h1 className="text-4xl font-bold mb-4 text-gray-800">
          Welcome, {user?.name || "User"}!
        </h1>
        <p className="text-gray-600 text-lg">
         Welcome to your dashboard page.
        </p>
      </div>
    </div>
  );
}