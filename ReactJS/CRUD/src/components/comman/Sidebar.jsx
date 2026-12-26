import { NavLink } from "react-router-dom";
import {
  FiGrid,
  FiUsers,
  FiUser,
  FiSettings,
  FiX,
} from "react-icons/fi";

const Sidebar = ({ role, isOpen, closeSidebar }) => {
  const adminLinks = [
    { name: "Dashboard", path: "/admin", icon: <FiGrid /> },
    { name: "Manage Users", path: "/admin/users", icon: <FiUsers /> },
    { name: "Settings", path: "/admin/settings", icon: <FiSettings /> },
  ];

  const userLinks = [
    { name: "Dashboard", path: "/user", icon: <FiGrid /> },
    { name: "My Profile", path: "/user/profile", icon: <FiUser /> },
  ];

  const links = role === "admin" ? adminLinks : userLinks;

  return (
    <>
      {isOpen && (
        <div
          onClick={closeSidebar}
          className="fixed inset-0 bg-black/40 z-30 lg:hidden"
        />
      )}

      <aside
        className={`fixed top-0 left-0 z-40 h-screen w-64 bg-slate-900 text-white transition-transform duration-300 lg:translate-x-0
        ${isOpen ? "translate-x-0" : "-translate-x-full"}`}
      >
        <div className="h-16 px-6 flex items-center justify-between border-b border-slate-700">
          <h1 className="text-xl font-bold">
            <span className="text-blue-400">User</span>Panel
          </h1>

          <button onClick={closeSidebar} className="lg:hidden">
            <FiX size={22} />
          </button>
        </div>

        <div className="px-4 py-6">
          <p className="text-xs uppercase text-slate-400 mb-4">
            {role} menu
          </p>

          <nav className="space-y-2">
            {links.map((link) => (
              <NavLink
                key={link.path}
                to={link.path}
                end
                onClick={closeSidebar}
                className={({ isActive }) =>
                  `flex items-center gap-3 px-4 py-3 rounded-lg transition ${
                    isActive
                      ? "bg-blue-600 text-white"
                      : "text-slate-300 hover:bg-slate-800"
                  }`
                }
              >
                {link.icon}
                <span>{link.name}</span>
              </NavLink>
            ))}
          </nav>
        </div>
      </aside>
    </>
  );
};

export default Sidebar;