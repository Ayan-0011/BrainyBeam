import {
  BrowserRouter,
  Routes,
  Route,
  Navigate,
} from "react-router-dom";

import { AuthProvider, useAuth } from "./context/AuthContext";
import { Toaster } from "react-hot-toast";

import ProtectedRoute from "./components/comman/ProtectedRoute";

import AdminLayout from "./layout/AdminLayout";
import UserLayout from "./layout/UserLayout";

import Login from "./pages/Login";
import AdminDashboard from "./pages/AdminDashboard";
import UserDashboard from "./pages/UserDashboard";
import ManageUsers from "./pages/ManageUsers";

const AppRoutes = () => {
  const { user, loading } = useAuth();

  if (loading) return <div className="p-10">Loading...</div>;

  const home = user
    ? user.role === "admin" ? "/admin" : "/user"
    : "/login";

  return (
    <Routes>

      <Route
        path="/login"
        element={
          user ? <Navigate to={home} replace /> : <Login />
        }
      />

      <Route element={<ProtectedRoute allowedRoles={["admin"]} />}>
        <Route path="/admin" element={<AdminLayout />}>
          <Route index element={<AdminDashboard />} />
          <Route path="users" element={<ManageUsers />} />
        </Route>
      </Route>

      <Route element={<ProtectedRoute allowedRoles={["user"]} />}>
        <Route path="/user" element={<UserLayout />}>
          <Route index element={<UserDashboard />} />
        </Route>
      </Route>

      <Route path="*" element={<Navigate to={home} replace />} />

    </Routes>
  );
};

function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <Toaster position="top-right" />
        <AppRoutes />
      </AuthProvider>
    </BrowserRouter>
  );
}

export default App;