import { FiMenu, FiLogOut } from "react-icons/fi";
import { useAuth } from "../../context/AuthContext";
import { useNavigate } from "react-router-dom";
import toast from "react-hot-toast";

const Navbar = ({ onMenuClick }) => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    toast.success("Logged out successfully!");
    navigate("/login", { replace: true });
  };

  return (
    <header className="h-16 bg-white border-b flex items-center justify-between px-4 md:px-8">

      <div className="flex items-center gap-3">
        <button
          onClick={onMenuClick}
          className="lg:hidden text-xl text-slate-600"
        >
          <FiMenu />
        </button>

        <h2 className="font-semibold text-slate-700">
          Dashboard
        </h2>
      </div>

      <div className="flex items-center gap-4">

        <div className="text-right hidden sm:block">
          <p className="text-sm font-semibold text-slate-800">
            {user?.name}
          </p>

          <p className="text-xs text-slate-500 capitalize">
            {user?.role}
          </p>
        </div>

        <div className="w-10 h-10 bg-blue-100 text-blue-600 rounded-full flex items-center justify-center font-bold">
          {user?.name?.charAt(0).toUpperCase()}
        </div>

        <button
          onClick={handleLogout}
          className="flex items-center gap-2 text-red-500 hover:bg-red-50 px-3 py-2 rounded-lg transition"
        >
          <FiLogOut />
          <span className="hidden sm:block">Logout</span>
        </button>

      </div>
    </header>
  );
};

export default Navbar;