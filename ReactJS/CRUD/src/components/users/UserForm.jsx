import { useEffect, useState } from "react";
import { FiX, FiUser, FiMail, FiPhone, FiLock } from "react-icons/fi";

const UserForm = ({ initialData, onSubmit, onClose, loading }) => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    phone: "",
    role: "user",
  });

  useEffect(() => {
    if (initialData) {
      setFormData({
        name: initialData.name || "",
        email: initialData.email || "",
        password: initialData.password || "",
        phone: initialData.phone || "",
        role: initialData.role || "user",
      });
    }
  }, [initialData]);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit(formData);
  };

  const fields = [
    {
      name: "name",
      label: "Full Name",
      placeholder: "Enter full name",
      icon: <FiUser />,
      type: "text",
    },
    {
      name: "email",
      label: "Email Address",
      placeholder: "Enter email",
      icon: <FiMail />,
      type: "email",
    },
    {
      name: "phone",
      label: "Phone Number",
      placeholder: "Enter phone number",
      icon: <FiPhone />,
      type: "tel",
    },
    {
      name: "password",
      label: "Password",
      placeholder: "Enter password",
      icon: <FiLock />,
      type: "password",
    },
  ];

  return (
    <div className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4">

      <div className="bg-white w-full max-w-lg rounded-2xl shadow-xl overflow-hidden">

        <div className="flex justify-between items-center p-6 border-b">
          <div>
            <h2 className="text-xl font-bold text-slate-800">
              {initialData ? "Edit User" : "Add New User"}
            </h2>

            <p className="text-sm text-slate-500 mt-1">
              Fill in the user details below.
            </p>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="text-slate-500 hover:text-red-500"
          >
            <FiX size={22} />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-4">

          {fields.map((field) => (
            <div key={field.name}>
              <label className="block text-sm font-medium text-slate-700 mb-2">
                {field.label}
              </label>

              <div className="flex items-center border rounded-lg px-3 focus-within:border-blue-500">
                <span className="text-slate-400">
                  {field.icon}
                </span>

                <input
                  type={field.type}
                  name={field.name}
                  value={formData[field.name]}
                  onChange={handleChange}
                  placeholder={field.placeholder}
                  required
                  className="w-full p-3 outline-none text-sm"
                />
              </div>
            </div>
          ))}

          <div>
            <label className="block text-sm font-medium text-slate-700 mb-2">
              User Role
            </label>

            <select
              name="role"
              value={formData.role}
              onChange={handleChange}
              className="w-full border rounded-lg p-3 outline-none focus:border-blue-500"
            >
              <option value="user">User</option>
              <option value="admin">Admin</option>
            </select>
          </div>

          <div className="flex justify-end gap-3 pt-3">

            <button
              type="button"
              onClick={onClose}
              className="px-5 py-2.5 rounded-lg border text-slate-600 hover:bg-slate-50"
            >
              Cancel
            </button>

            <button
              type="submit"
              disabled={loading}
              className="px-5 py-2.5 rounded-lg bg-blue-600 text-white hover:bg-blue-700 disabled:opacity-50"
            >
              {loading
                ? "Saving..."
                : initialData
                ? "Update User"
                : "Create User"}
            </button>

          </div>

        </form>
      </div>
    </div>
  );
};

export default UserForm;