import { useEffect, useState } from "react";
import { FiPlus, FiSearch, FiUsers } from "react-icons/fi";
import toast from "react-hot-toast";

import UserTable from "../components/users/UserTable";
import UserForm from "../components/users/UserForm";

import { useAuth } from "../context/AuthContext";

import {
  getUsers,
  createUser,
  updateUser,
  deleteUser,
} from "../service/UserServices";

const ManageUsers = () => {
  const { user: currentUser } = useAuth();

  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  const [showModal, setShowModal] = useState(false);
  const [editingUser, setEditingUser] = useState(null);

  const [search, setSearch] = useState("");

  // Fetch users
  const fetchUsers = async () => {
    try {
      setLoading(true);

      const data = await getUsers();
      setUsers(data);
    } catch (error) {
      toast.error("Failed to fetch users");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  // Open Add Modal
  const handleAdd = () => {
    setEditingUser(null);
    setShowModal(true);
  };

  // Open Edit Modal
  const handleEdit = (selectedUser) => {
    if (selectedUser.id === currentUser.id) {
      toast.error("You cannot edit your own account here.");
      return;
    }

    setEditingUser(selectedUser);
    setShowModal(true);
  };

  // Create or Update User
  const handleSubmit = async (formData) => {
    try {
      setSaving(true);

      // Check duplicate email
      const duplicateEmail = users.some(
        (item) =>
          item.email.toLowerCase() === formData.email.trim().toLowerCase() &&
          item.id !== editingUser?.id
      );

      if (duplicateEmail) {
        toast.error("Email already exists!");
        return;
      }

      const payload = {
        ...formData,
        name: formData.name.trim(),
        email: formData.email.trim().toLowerCase(),
        phone: formData.phone.trim(),
      };

      if (editingUser) {
        await updateUser(editingUser.id, payload);
        toast.success("User updated successfully!");
      } else {
        await createUser(payload);
        toast.success("User created successfully!");
      }

      setShowModal(false);
      setEditingUser(null);

      await fetchUsers();

    } catch (error) {
      toast.error("Something went wrong!");
    } finally {
      setSaving(false);
    }
  };

  // Delete User
  const handleDelete = async (selectedUser) => {
    if (selectedUser.id === currentUser.id) {
      toast.error("You cannot delete your own account!");
      return;
    }

    const confirmDelete = window.confirm(
      `Are you sure you want to delete ${selectedUser.name}?`
    );

    if (!confirmDelete) return;

    try {
      await deleteUser(selectedUser.id);

      setUsers((prevUsers) =>
        prevUsers.filter((item) => item.id !== selectedUser.id)
      );

      toast.success("User deleted successfully!");

    } catch (error) {
      toast.error("Failed to delete user");
    }
  };

  // Search users
  const filteredUsers = users.filter((item) => {
    const searchValue = search.toLowerCase();

    return (
      item.name.toLowerCase().includes(searchValue) ||
      item.email.toLowerCase().includes(searchValue) ||
      item.role.toLowerCase().includes(searchValue)
    );
  });

  return (
    <div className="space-y-6">

      {/* Page Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">

        <div>
          <h1 className="text-2xl font-bold text-slate-800">
            Manage Users
          </h1>

          <p className="text-slate-500 mt-1">
            Create, update and manage user accounts.
          </p>
        </div>

        <button
          onClick={handleAdd}
          className="flex items-center justify-center gap-2 bg-blue-600 text-white px-5 py-3 rounded-lg hover:bg-blue-700 transition"
        >
          <FiPlus size={18} />
          Add New User
        </button>

      </div>

      {/* Statistics */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">

        <div className="bg-white p-5 rounded-xl shadow-sm">
          <p className="text-sm text-slate-500">Total Users</p>

          <h2 className="text-2xl font-bold mt-2">
            {users.length}
          </h2>
        </div>

        <div className="bg-white p-5 rounded-xl shadow-sm">
          <p className="text-sm text-slate-500">Administrators</p>

          <h2 className="text-2xl font-bold mt-2 text-purple-600">
            {users.filter((item) => item.role === "admin").length}
          </h2>
        </div>

        <div className="bg-white p-5 rounded-xl shadow-sm">
          <p className="text-sm text-slate-500">Normal Users</p>

          <h2 className="text-2xl font-bold mt-2 text-green-600">
            {users.filter((item) => item.role === "user").length}
          </h2>
        </div>

      </div>

      {/* User Table */}
      <div className="bg-white rounded-xl shadow-sm border border-slate-100">

        <div className="p-5 border-b flex flex-col sm:flex-row sm:items-center justify-between gap-4">

          <div className="flex items-center gap-2">
            <FiUsers className="text-blue-600 text-xl" />

            <h2 className="font-bold text-slate-800">
              All Users ({filteredUsers.length})
            </h2>
          </div>

          <div className="flex items-center border rounded-lg px-3 w-full sm:w-72">
            <FiSearch className="text-slate-400" />

            <input
              type="text"
              placeholder="Search users..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full p-2.5 outline-none text-sm"
            />
          </div>

        </div>

        {loading ? (
          <div className="p-12 text-center text-slate-500">
            Loading users...
          </div>
        ) : (
          <UserTable
            users={filteredUsers}
            onEdit={handleEdit}
            onDelete={handleDelete}
          />
        )}

      </div>

      {/* Add/Edit Modal */}
      {showModal && (
        <UserForm
          initialData={editingUser}
          onSubmit={handleSubmit}
          onClose={() => {
            setShowModal(false);
            setEditingUser(null);
          }}
          loading={saving}
        />
      )}

    </div>
  );
};

export default ManageUsers;