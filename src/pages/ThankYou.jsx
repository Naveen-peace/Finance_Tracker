// src/pages/ThankYou.jsx
import { useEffect } from "react";
import { useNavigate } from "react-router-dom";

export default function ThankYou() {
  const navigate = useNavigate();

 useEffect(() => {
  setTimeout(() => {
    navigate("/", { replace: true }); // 🔥 no back
  }, 3000);
}, []);

  return (
    <div className="h-screen flex items-center justify-center bg-gradient-to-br from-purple-300 via-blue-200 to-teal-200">

      <div className="bg-white/40 backdrop-blur-md p-10 rounded-xl shadow-xl text-center">

        <img
          src="https://cdn-icons-png.flaticon.com/512/3159/3159066.png"
          alt="thank you"
          className="w-32 mx-auto mb-4"
        />

        <h2 className="text-2xl font-semibold text-gray-700">
          Thank You!
        </h2>

        <p className="text-gray-500 mt-2">
          You have been logged out successfully
        </p>

        <p className="text-sm text-gray-400 mt-4">
          Redirecting to login...
        </p>

      </div>
    </div>
  );
}