"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { toast } from "sonner";

export default function AuthRedirect() {
  const router = useRouter();

  useEffect(() => {
    // 1. Show the toast immediately
    toast.error("User not found. Redirecting...");

    // 2. Wait 2 seconds so the user sees the error UI, then redirect
    const timer = setTimeout(() => {
      router.push("/");
    }, 2000);

    // Cleanup timer if the component unmounts
    return () => clearTimeout(timer);
  }, [router]);

  return (
    <div className="min-h-screen w-full flex flex-col items-center justify-center px-4">
      <div className="max-w-md w-full shadow-lg rounded-2xl p-8 text-center border border-gray-100">
        {/* Error Icon */}
        <div className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-full bg-red-100">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            viewBox="0 0 24 24"
            strokeWidth="2"
            stroke="currentColor"
            className="h-8 w-8 text-red-600"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M12 9v3.75m9-.75a9 9 0 11-18 0 9 9 0 0118 0zm-9 3.75h.008v.008H12v-.008z"
            />
          </svg>
        </div>

        {/* Main Text */}
        <h2 className="text-2xl font-bold tracking-tight text-gray-900 mb-2">
          Access Denied
        </h2>
        <p className="text-gray-500 mb-8">
          We couldn't find your user profile. You are being redirected to the
          homepage.
        </p>

        {/* Loading Spinner */}
        <div className="flex items-center justify-center space-x-2 text-sm text-gray-400 font-medium">
          <svg
            className="animate-spin h-5 w-5 text-gray-500"
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            viewBox="0 0 24 24"
          >
            <circle
              className="opacity-25"
              cx="12"
              cy="12"
              r="10"
              stroke="currentColor"
              strokeWidth="4"
            ></circle>
            <path
              className="opacity-75"
              fill="currentColor"
              d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
            ></path>
          </svg>
          <span>Redirecting...</span>
        </div>
      </div>
    </div>
  );
}
