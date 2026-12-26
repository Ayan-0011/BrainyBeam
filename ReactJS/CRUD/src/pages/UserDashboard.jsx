import { FiUser, FiMail, FiPhone } from "react-icons/fi";
import { useAuth } from "../context/AuthContext";

const UserDashboard = () => {
  const { user } = useAuth();

  return (
    <div className="space-y-6">

      <div>
        <h1 className="text-2xl font-bold text-slate-800">
          Welcome, {user?.name}!
        </h1>

        <p className="text-slate-500 mt-1">
          Manage your personal account.
        </p>
      </div>

      <div className="bg-white rounded-xl shadow-sm p-6 max-w-2xl">

        <div className="flex items-center gap-4 mb-6">

          <div className="w-16 h-16 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center text-2xl">
            <FiUser />
          </div>

          <div>
            <h2 className="text-xl font-bold text-slate-800">
              {user?.name}
            </h2>

            <p className="text-sm text-slate-500 capitalize">
              {user?.role}
            </p>
          </div>

        </div>

        <div className="space-y-4">

          <div className="flex items-center gap-3 text-slate-600">
            <FiMail />
            <span>{user?.email}</span>
          </div>

          <div className="flex items-center gap-3 text-slate-600">
            <FiPhone />
            <span>{user?.phone}</span>
          </div>

        </div>

      </div>

    </div>
  );
};

export default UserDashboard;