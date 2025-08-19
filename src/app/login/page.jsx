"use client";

import { useState } from "react";
import { FiUser, FiLock } from "react-icons/fi";

export default function LoginPage() {
  const [name, setName] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  return (
    <div className="flex items-center justify-center min-h-screen bg-gray-50">
      <div className="bg-white p-8 rounded-lg shadow-md w-full max-w-md border border-gray-200">
        {/* Title */}
        <h2 className="text-xl font-semibold text-gray-900 mb-6">
          Login to your Account
        </h2>

        {/* Name */}
        <label className="block text-sm font-medium text-gray-700 mb-1">
          Name
        </label>
        <div className="flex items-center border border-gray-300 rounded-full px-4 py-2 mb-4">
          <FiUser className="text-gray-400 mr-2" />
          <input
            type="text"
            placeholder="Enter Your Name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="flex-1 outline-none text-gray-700 placeholder-gray-400"
          />
        </div>

        {/* Password */}
        <label className="block text-sm font-medium text-gray-700 mb-1">
          Password
        </label>
        <div className="flex items-center border border-gray-300 rounded-full px-4 py-2 mb-4">
          <FiLock className="text-gray-400 mr-2" />
          <input
            type="password"
            placeholder="Enter Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="flex-1 outline-none text-gray-700 placeholder-gray-400"
          />
        </div>

        {/* Confirm Password */}
        <label className="block text-sm font-medium text-gray-700 mb-1">
          Confirm Password
        </label>
        <div className="flex items-center border border-gray-300 rounded-full px-4 py-2 mb-2">
          <FiLock className="text-gray-400 mr-2" />
          <input
            type="password"
            placeholder="Enter Password"
            value={confirmPassword}
            onChange={(e) => setConfirmPassword(e.target.value)}
            className="flex-1 outline-none text-gray-700 placeholder-gray-400"
          />
        </div>

        {/* Forgot Password */}
        <div className="text-right mb-4">
          <a
            href="#"
            className="text-sm text-gray-500 hover:text-gray-700"
          >
            Forgot Password?
          </a>
        </div>

        {/* Terms Checkbox */}
        <div className="flex items-center mb-4">
          <input
            type="checkbox"
            className="w-4 h-4 border-gray-300 rounded"
          />
          <p className="ml-2 text-xs text-gray-500">
            By continuing, you agree to Soft Doc’s Privacy Policy & Terms of Use
          </p>
        </div>

        {/* Sign Up Button */}
        <button className="w-full bg-yellow-400 text-white font-medium py-2 rounded-full hover:bg-yellow-500 transition">
          Sign Up
        </button>
      </div>
    </div>
  );
}
