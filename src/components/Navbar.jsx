// src/components/Navbar.jsx
import { NavLink } from "react-router-dom";
import { logout } from "../services/authService";
import { useNavigate } from "react-router-dom";

export default function Navbar({ open, setOpen }) {
    const menu = [
        { name: "Dashboard", path: "/home" },
        { name: "Transactions", path: "/home/transactions" },
    ];
    const navigate = useNavigate(); 

    // const handleLogout = async () => {
    //     await logout();
    //     navigate("/thankyou", { replace: true }); 
    // };
    const handleLogout = () => {
        navigate("/thankyou", { replace: true });

        setTimeout(async () => {
            await logout();
        }, 500);
    };

    return (

        <div
            className={`fixed h-full  flex flex-col justify-between  bg-white/30 backdrop-blur-md shadow transition-all duration-300
      ${open ? "w-[220px]" : "w-[80px]"}`}
        >
            <div className="">
                {/* Top Section (BURGER + LOGO) */}
                <div className="flex items-center justify-between p-4">
                    {/* Burger */}
                    <button
                        onClick={() => setOpen(!open)}
                        className="bg-white px-2 py-1 rounded shadow"
                    >
                        ☰
                    </button>
                </div>

                <div className="flex flex-col gap-2 px-2 mt-4">
                    {menu.map((item) => (
                        <NavLink
                            key={item.name}
                            to={item.path}
                            end={item.path === "/home"}
                            className={({ isActive }) =>
                                `p-3 rounded-lg transition ${isActive
                                    ? "bg-purple-300 text-white"
                                    : "text-gray-700 hover:bg-purple-400"
                                }`
                            }
                        >
                            {open ? item.name : item.name[0]}
                        </NavLink>
                    ))}
                </div>
            </div>
            <div className="p-4">
                <button
                    onClick={handleLogout}
                    className="w-full bg-red-500 hover:bg-red-600 text-white py-2 rounded-lg"
                >
                    {open ? "Logout" : "⎋"}
                </button>
            </div>
        </div>

    );
}

