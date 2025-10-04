import React, { useState } from "react";
import { useCounterStore, useUserInfoStore } from "../src/store/index";

const App = () => {
  const { counter, inCrement, deCrement } = useCounterStore();
  const { setUserInfo, logout, isLoggedIn, username } = useUserInfoStore();

  const [form, setForm] = useState({ username: "", password: "" });
  const [error, setError] = useState("");

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!form.username.trim() || !form.password.trim()) {
      setError("Both fields are required!");
      return;
    }

    setError("");
    setUserInfo(form);
  };

  // 🔹 Login View
  if (!isLoggedIn) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-amber-100 to-amber-300 p-4">
        <div className="w-full max-w-xs sm:max-w-sm md:max-w-md bg-white rounded-2xl shadow-lg p-6 sm:p-8 flex flex-col gap-6">
          <h1 className="text-center text-2xl sm:text-3xl font-bold text-amber-700">
            Welcome Back 👋
          </h1>

          <form
            onSubmit={handleSubmit}
            className="flex flex-col gap-5 w-full text-amber-900"
          >
            <input
              type="text"
              name="username"
              value={form.username}
              onChange={handleChange}
              placeholder="Enter your username"
              required
              className="p-3 w-full border border-amber-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-amber-400 placeholder-amber-400 text-sm sm:text-base"
            />

            <input
              type="password"
              name="password"
              value={form.password}
              onChange={handleChange}
              placeholder="Enter your password"
              required
              className="p-3 w-full border border-amber-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-amber-400 placeholder-amber-400 text-sm sm:text-base"
            />

            {error && (
              <p className="text-red-600 text-xs sm:text-sm text-center">{error}</p>
            )}

            <button
              type="submit"
              className="bg-amber-500 hover:bg-amber-600 text-white font-semibold py-3 rounded-xl shadow-md transition-transform duration-200 active:scale-95"
            >
              Login
            </button>
          </form>

          <p className="text-xs sm:text-sm text-center text-amber-800 opacity-80">
            Built with ❤️ using Zustand + React + Tailwind
          </p>
        </div>
      </div>
    );
  }

  // 🔹 Counter View
  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-amber-100 to-amber-300 p-4">
      <div className="w-full max-w-xs sm:max-w-sm md:max-w-md bg-white rounded-2xl shadow-lg p-6 sm:p-8 flex flex-col items-center gap-6">
        <h1 className="text-xl sm:text-2xl font-semibold text-amber-700 text-center">
          Hello, {username} 👋
        </h1>

        <div className="text-6xl sm:text-7xl font-extrabold text-amber-900">
          {counter}
        </div>

        <div className="flex gap-8 justify-center items-center">
          <button
            onClick={deCrement}
            className="text-3xl font-bold bg-amber-500 hover:bg-amber-600 text-white rounded-full w-14 h-14 sm:w-16 sm:h-16 flex items-center justify-center shadow-md active:scale-95 transition-transform duration-200"
          >
            −
          </button>
          <button
            onClick={inCrement}
            className="text-3xl font-bold bg-amber-500 hover:bg-amber-600 text-white rounded-full w-14 h-14 sm:w-16 sm:h-16 flex items-center justify-center shadow-md active:scale-95 transition-transform duration-200"
          >
            +
          </button>
        </div>

        <button
          onClick={logout}
          className="bg-red-500 hover:bg-red-600 text-white font-semibold py-3 px-8 rounded-xl shadow-md transition-transform duration-200 active:scale-95 text-sm sm:text-base"
        >
          Logout
        </button>
      </div>
    </div>
  );
};

export default App;
