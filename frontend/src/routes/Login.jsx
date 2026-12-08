
import React from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { Link } from "react-router-dom";

// 1. Define the Zod validation schema
const loginSchema = z.object({
  Email: z
    .string()
    .trim()
    .min(1, "Email is required")
    .email("Enter a valid email address"),

  Password: z
    .string()
    .min(1, "Password is required")
    .min(8, "Password must contain at least 8 characters")
    .max(20, "Password cannot exceed 20 characters"),
});

const Login = () => {
  // 2. Configure React Hook Form with Zod
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm({
    resolver: zodResolver(loginSchema),
  });

  
  const onSubmit = async (data) => {
    try {
      console.log("Login data:", data);

    
    } catch (error) {
      console.error("Login failed:", error);
    }
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-linear-to-br from-blue-100 via-white to-purple-100 px-4 py-10">
      <div className="w-full max-w-md rounded-2xl bg-white p-8 shadow-xl sm:p-10">

        {/* Heading */}
        <div className="mb-8 text-center">
          <h1 className="text-3xl font-bold text-gray-800">
            Welcome Back!
          </h1>

          <p className="mt-2 text-sm text-gray-500">
            Login to continue to your account
          </p>
        </div>

        
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">

          {/* Email */}
          <div>
            <label
              htmlFor="Email"
              className="mb-2 block text-sm font-semibold text-gray-700"
            >
              Email Address
            </label>

            <input
              id="Email"
              type="email"
              autoComplete="email"
              placeholder="Enter your email"
              {...register("Email")}
              className={`w-full rounded-lg border px-4 py-3 text-gray-800 outline-none transition focus:ring-2 ${
                errors.Email
                  ? "border-red-500 focus:ring-red-200"
                  : "border-gray-300 focus:border-blue-500 focus:ring-blue-200"
              }`}
            />

            {errors.Email && (
              <p className="mt-1 text-sm text-red-500">
                {errors.Email.message}
              </p>
            )}
          </div>

          
          <div>
            <label
              htmlFor="Password"
              className="mb-2 block text-sm font-semibold text-gray-700"
            >
              Password
            </label>

            <input
              id="Password"
              type="password"
              autoComplete="current-password"
              placeholder="Enter your password"
              {...register("Password")}
              className={`w-full rounded-lg border px-4 py-3 text-gray-800 outline-none transition focus:ring-2 ${
                errors.Password
                  ? "border-red-500 focus:ring-red-200"
                  : "border-gray-300 focus:border-blue-500 focus:ring-blue-200"
              }`}
            />

            {errors.Password && (
              <p className="mt-1 text-sm text-red-500">
                {errors.Password.message}
              </p>
            )}
          </div>

          {/* Forgot Password */}
          <div className="flex justify-end">
            <Link
              to="/forgot-password"
              className="text-sm font-medium text-blue-600 hover:text-blue-800"
            >
              Forgot password?
            </Link>
          </div>

          {/* Login Button */}
          <button
            type="submit"
            disabled={isSubmitting}
            className="w-full rounded-lg bg-blue-600 py-3 font-semibold text-white transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-60"
          >
            {isSubmitting ? "Logging in..." : "Login"}
          </button>
        </form>

        
        <p className="mt-6 text-center text-sm text-gray-600">
          Don't have an account?{" "}
          <Link
            to="/signup"
            className="font-semibold text-blue-600 hover:text-blue-800"
          >
            Sign Up
          </Link>
        </p>

      </div>
    </div>
  );
};

export default Login;

