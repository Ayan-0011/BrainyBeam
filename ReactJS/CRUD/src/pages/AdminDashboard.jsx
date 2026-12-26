import { FiUsers, FiUserCheck, FiShield } from "react-icons/fi";
import StatCard from "../components/comman/StatCard";
import { useAuth } from "../context/AuthContext";

const AdminDashboard = () => {
  const { user } = useAuth();

  return (
    <div className="space-y-8">

      <div>
        <h1 className="text-2xl font-bold text-slate-800">
          Welcome back, {user?.name}!
        </h1>

        <p className="text-slate-500 mt-1">
          Here's what's happening with your dashboard today.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-5">

        <StatCard
          title="Total Users"
          value="3"
          icon={<FiUsers />}
          color="bg-blue-100 text-blue-600"
        />

        <StatCard
          title="Active Users"
          value="2"
          icon={<FiUserCheck />}
          color="bg-green-100 text-green-600"
        />

        <StatCard
          title="Admin Accounts"
          value="1"
          icon={<FiShield />}
          color="bg-purple-100 text-purple-600"
        />

      </div>

      <div className="bg-white rounded-xl p-6 shadow-sm">
        <h2 className="font-bold text-lg text-slate-800">
          Quick Overview
        </h2>

        <p className="text-slate-500 mt-2">
          Welcome to your User Management Dashboard.
          You can manage users and monitor your application here.
        </p>
      </div>

    </div>
  );
};

export default AdminDashboard;