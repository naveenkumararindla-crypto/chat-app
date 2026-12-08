
import { useEffect } from "react";
import { useForm } from "react-hook-form";
import {  z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import { registerUser } from "../store/authslice";
import { Link } from "react-router-dom";

// 1. Define the Zod schema
const signupSchema = z
  .object({
    Name: z
      .string()
      .trim()
      .min(3, "Name must contain at least 3 characters")
      .max(30, "Name cannot exceed 30 characters"),

    Email: z
      .string()
      .trim()
      .min(1, "Email is required")
      .email("Enter a valid email address"),

    Password: z
      .string()
      .trim()
      .min(8, "Password must contain at least 8 characters")
      .max(20, "Password cannot exceed 20 characters"),

    confirmPassword: z
      .string()
      .min(1, "Please confirm your password"),

     profilePicture: z
  .any()
  .optional()
  .refine(
    (files) => !files?.[0] || ["image/png", "image/jpeg"].includes(files[0].type),
    "Only PNG or JPEG images are allowed"
  )
  .refine(
    (files) => !files?.[0] || files[0].size <= 5 * 1024 * 1024,
    "Image should be less than or equal to 5MB"
  ),
  })
  .refine((data) => data.Password === data.confirmPassword, {
    message: "Passwords do not match",
    path: ["confirmPassword"],
  });

const Signup = () => {
  // 2. Configure React Hook Form with Zod

  const dispatch = useDispatch();
  const navigate = useNavigate();

  const { isAuthenticated, loading, error } = useSelector(
    (state) => state.auth
  );
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm({
    resolver: zodResolver(signupSchema),
  });

  
   useEffect(() => {
    if (isAuthenticated) {
      navigate("/");
    }
  }, [isAuthenticated, navigate]);

  
  const onSubmit = async (data) => {
  const { confirmPassword, profilePicture, ...userData } = data;

  const formData = new FormData();

  formData.append("Name", userData.Name);
  formData.append("Email", userData.Email);
  formData.append("Password", userData.Password);

  if (profilePicture?.[0]) {
    formData.append("profilePicture", profilePicture[0]);
  }

  console.log(formData);
 try {
    await dispatch(registerUser(formData)).unwrap();
  } catch (err) {
    console.error("Registration failed:", err);
  }
};

  return (
    <div className="flex min-h-screen items-center justify-center bg-linear-to-br from-blue-100 via-white to-purple-100 px-4 py-10">
      <div className="w-full max-w-md rounded-2xl bg-white p-8 shadow-xl sm:p-10">

        {/* Heading */}
        <div className="mb-8 text-center">
          <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-blue-600 text-2xl font-bold text-white">
            C
          </div>

          <h1 className="text-3xl font-bold text-gray-800">
            Create Account
          </h1>

          <p className="mt-2 text-sm text-gray-500">
            Join us and start chatting with your friends.
          </p>
        </div>

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">

          {/* Name */}
          <div>
            <label
              htmlFor="Name"
              className="mb-1.5 block text-sm font-semibold text-gray-700"
            >
              Full Name
            </label>

            <input
              id="Name"
              type="text"
              placeholder="Enter your full name"
              autoComplete="name"
              {...register("Name")}
              className={`w-full rounded-lg border px-4 py-3 outline-none focus:ring-2 ${
                errors.Name
                  ? "border-red-500 focus:ring-red-200"
                  : "border-gray-300 focus:border-blue-500 focus:ring-blue-100"
              }`}
            />

            {errors.Name && (
              <p className="mt-1 text-sm text-red-600">
                {errors.Name.message}
              </p>
            )}
          </div>

          {/* Email */}
          <div>
            <label
              htmlFor="Email"
              className="mb-1.5 block text-sm font-semibold text-gray-700"
            >
              Email Address
            </label>

            <input
              id="Email"
              type="email"
              placeholder="you@example.com"
              autoComplete="email"
              {...register("Email")}
              className={`w-full rounded-lg border px-4 py-3 outline-none focus:ring-2 ${
                errors.Email
                  ? "border-red-500 focus:ring-red-200"
                  : "border-gray-300 focus:border-blue-500 focus:ring-blue-100"
              }`}
            />

            {errors.Email && (
              <p className="mt-1 text-sm text-red-600">
                {errors.Email.message}
              </p>
            )}
          </div>

          {/* Password */}
          <div>
            <label
              htmlFor="Password"
              className="mb-1.5 block text-sm font-semibold text-gray-700"
            >
              Password
            </label>

            <input
              id="Password"
              type="password"
              placeholder="Create a password"
              autoComplete="new-password"
              {...register("Password")}
              className={`w-full rounded-lg border px-4 py-3 outline-none focus:ring-2 ${
                errors.Password
                  ? "border-red-500 focus:ring-red-200"
                  : "border-gray-300 focus:border-blue-500 focus:ring-blue-100"
              }`}
            />

            {errors.Password && (
              <p className="mt-1 text-sm text-red-600">
                {errors.Password.message}
              </p>
            )}
          </div>

          {/* Confirm Password */}
          <div>
            <label
              htmlFor="confirmPassword"
              className="mb-1.5 block text-sm font-semibold text-gray-700"
            >
              Confirm Password
            </label>

            <input
              id="confirmPassword"
              type="password"
              placeholder="Re-enter your password"
              autoComplete="new-password"
              {...register("confirmPassword")}
              className={`w-full rounded-lg border px-4 py-3 outline-none focus:ring-2 ${
                errors.confirmPassword
                  ? "border-red-500 focus:ring-red-200"
                  : "border-gray-300 focus:border-blue-500 focus:ring-blue-100"
              }`}
            />

            {errors.confirmPassword && (
              <p className="mt-1 text-sm text-red-600">
                {errors.confirmPassword.message}
              </p>
            )}
          </div>


       

{/* Profile picture */}

<div>
  <label htmlFor="profilePicture"
  className="mb-1.5 block text-sm font-semibold text-gray-700">
    Profile Picture
  </label>

   <input
  id="profilePicture"
  type="file"
  accept="image/png,image/jpeg"
  {...register("profilePicture")}
  className="w-full rounded-lg border border-gray-300 px-4 py-3"
/>
{errors.profilePicture && (
  <p className="mt-1 text-sm text-red-600">{errors.profilePicture.message}</p>
)}

</div>

          {/* Submit */}
          <button
            type="submit"
            disabled={isSubmitting}
            className="w-full rounded-lg bg-blue-600 py-3 font-semibold text-white shadow-md transition hover:bg-blue-700 focus:outline-none focus:ring-4 focus:ring-blue-200 disabled:cursor-not-allowed disabled:opacity-60"
          >
            {isSubmitting ? "Creating Account..." : "Create Account"}
          </button>
        </form>
   
        {/* Login link */}
        <p className="mt-6 text-center text-sm text-gray-600">
          Already have an account?{" "}
          <Link to="/login"  className="text-blue-700">Log in</Link>
        </p>
      </div>
    </div>
  );
};

export default Signup;
