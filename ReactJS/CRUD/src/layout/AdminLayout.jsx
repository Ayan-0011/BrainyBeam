import { useState } from "react";
import { Outlet } from "react-router-dom";
import Sidebar from "../components/comman/Sidebar";
import Navbar from "../components/comman/Navbar";

const AdminLayout = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="min-h-screen bg-slate-100">

      <Sidebar
        role="admin"
        isOpen={isOpen}
        closeSidebar={() => setIsOpen(false)}
      />

      <div className="lg:ml-64">

        <Navbar onMenuClick={() => setIsOpen(true)} />

        <main className="p-4 md:p-8">
          <Outlet />
        </main>

      </div>

    </div>
  );
};

export default AdminLayout;