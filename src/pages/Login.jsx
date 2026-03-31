// src/pages/Login.jsx
import { useState } from "react";
import { login, register } from "../services/authService";
import { useNavigate } from "react-router-dom";

export default function Login() {
  const [isLogin, setIsLogin] = useState(true);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [toast, setToast] = useState("");
  const [toastType, setToastType] = useState("success"); // success | error
  const navigate = useNavigate();

  const showToast = (message, type = "success") => {
    setToast(message);
    setToastType(type);

    setTimeout(() => {
      setToast("");
    }, 3000);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    let res;

    if (isLogin) {
      res = await login(email.trim(), password);

      if (res.error) {
        if (res.error.message.includes("Invalid login")) {
          showToast("Account not found. Please register first.", "error");
        } else {
          showToast(res.error.message, "error");
        }
        return;
      }

      showToast("Login successful");
      setTimeout(() => navigate("/home"), 1000);

    } else {
      res = await register(email.trim(), password);

      if (res.error) {
        showToast(res.error.message, "error");
        return;
      }

      showToast("Account created successfully 🎉");
      setIsLogin(true);
    }
  };

  return (
    <div className="h-screen w-full flex items-center justify-center bg-gradient-to-br from-purple-400 via-blue-200 to-teal-200">
      
      {/* Toast */}
      {toast && (
        <div className={`absolute top-5 px-4 py-2 rounded shadow-lg text-white 
          ${toastType === "error" ? "bg-red-500" : "bg-green-500"}`}>
          {toast}
        </div>
      )}

      {/* Card */}
      <div className="w-[400px] h-[500px] bg-white/30 backdrop-blur-md rounded-xl shadow-2xl flex flex-col justify-center items-center px-8">

        <div className="text-gray-700 text-6xl mb-4">👤</div>

        <h2 className="text-gray-800 text-3xl font-light mb-8 tracking-wide">
          {isLogin ? "User Login" : "Register"}
        </h2>

        <form onSubmit={handleSubmit} className="w-full space-y-6">

          {/* Email */}
          <div className="flex items-center border-b border-gray-500">
            <span className="text-gray-600 text-lg mr-3">📧</span>
            <input
              type="email"
              placeholder="Email ID"
              list="email-suggestions"
              onChange={(e) => setEmail(e.target.value)}
              className="w-full bg-transparent outline-none text-gray-800 placeholder-gray-500 py-2"
            />

            {/* Suggestions */}
            <datalist id="email-suggestions">
              <option value="gmail.com" />
              <option value="yahoo.com" />
              <option value="outlook.com" />
            </datalist>
          </div>

          {/* Password */}
          <div className="flex items-center border-b border-gray-500">
            <span className="text-gray-600 text-lg mr-3">🔒</span>
            <input
              type="password"
              placeholder="Password"
              onChange={(e) => setPassword(e.target.value)}
              className="w-full bg-transparent outline-none text-gray-800 placeholder-gray-500 py-2"
            />
          </div>

          {/* Button */}
          <button
            type="submit"
            className="w-full bg-gray-800 hover:bg-gray-900 text-white py-2 rounded-md transition font-medium tracking-wide"
          >
            {isLogin ? "LOGIN" : "REGISTER"}
          </button>
        </form>

        {/* Switch */}
        <p
          onClick={() => setIsLogin(!isLogin)}
          className="text-gray-700 mt-6 cursor-pointer text-sm hover:underline"
        >
          {isLogin
            ? "Don't have an account? Register"
            : "Already have an account? Login"}
        </p>

      </div>
    </div>
  );
}