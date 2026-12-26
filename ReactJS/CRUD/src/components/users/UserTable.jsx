import { FiEdit2, FiTrash2, FiUser } from "react-icons/fi";

const UserTable = ({ users, onEdit, onDelete }) => {
  return (
    <div className="overflow-x-auto">

      <table className="w-full text-left">

        <thead className="bg-slate-50 text-slate-500 text-sm">
          <tr>
            <th className="p-4">User</th>
            <th className="p-4">Email</th>
            <th className="p-4">Phone</th>
            <th className="p-4">Role</th>
            <th className="p-4 text-center">Actions</th>
          </tr>
        </thead>

        <tbody className="divide-y divide-slate-100">

          {users.length > 0 ? (
            users.map((user) => (
              <tr key={user.id} className="hover:bg-slate-50">

                <td className="p-4">
                  <div className="flex items-center gap-3">

                    <div className="w-10 h-10 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center">
                      <FiUser />
                    </div>

                    <span className="font-medium text-slate-800">
                      {user.name}
                    </span>

                  </div>
                </td>

                <td className="p-4 text-sm text-slate-600">
                  {user.email}
                </td>

                <td className="p-4 text-sm text-slate-600">
                  {user.phone}
                </td>

                <td className="p-4">
                  <span
                    className={`px-3 py-1 rounded-full text-xs font-semibold capitalize ${
                      user.role === "admin"
                        ? "bg-purple-100 text-purple-700"
                        : "bg-green-100 text-green-700"
                    }`}
                  >
                    {user.role}
                  </span>
                </td>

                <td className="p-4">
                  <div className="flex justify-center gap-2">

                    <button
                      onClick={() => onEdit(user)}
                      className="p-2 rounded-lg bg-blue-50 text-blue-600 hover:bg-blue-100"
                      title="Edit User"
                    >
                      <FiEdit2 />
                    </button>

                    <button
                      onClick={() => onDelete(user)}
                      className="p-2 rounded-lg bg-red-50 text-red-600 hover:bg-red-100"
                      title="Delete User"
                    >
                      <FiTrash2 />
                    </button>

                  </div>
                </td>

              </tr>
            ))
          ) : (
            <tr>
              <td colSpan="5" className="p-10 text-center text-slate-500">
                No users found.
              </td>
            </tr>
          )}

        </tbody>

      </table>
    </div>
  );
};

export default UserTable;