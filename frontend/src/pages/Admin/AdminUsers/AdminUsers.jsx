import {
  Search,
  Users as UsersIcon,
  UserPlus,
  Trash2,
  Eye,
  Pencil,
  UserX,
} from "lucide-react";

import { useEffect, useMemo, useState } from "react";

import {
  getAllUsers,
  getUserById,
  updateAdminUserStatus,
  updateAdminUser,
  createAdminUser,
  deleteAdminUser
} from "../../../services/adminService";

import "./AdminUsers.css";

const AdminUsers = () => {
  const [users, setUsers] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [roleFilter, setRoleFilter] = useState("All");
  const [statusFilter, setStatusFilter] = useState("All");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [selectedUser, setSelectedUser] = useState(null);
  const [viewLoading, setViewLoading] = useState(false);
  const [viewError, setViewError] = useState("");
  const [editingUser, setEditingUser] = useState(null);
  const [editForm, setEditForm] = useState({
  fullName: "",
  email: "",
  role: "USER",
  });
  const [editLoading, setEditLoading] = useState(false);
  const [editError, setEditError] = useState("");
  const [showAddUser, setShowAddUser] = useState(false);
  const [addForm, setAddForm] = useState({
  fullName: "",
  email: "",
  password: "",
  role: "USER",
  });
  const [addLoading, setAddLoading] = useState(false);
  const [addError, setAddError] = useState("");
  
  
  

  useEffect(() => {
    const loadUsers = async () => {
      try {
        setLoading(true);
        setError("");

        const usersData = await getAllUsers();
        setUsers(usersData);
      } catch (err) {
        console.error("Admin users loading error:", err);
        setError(
          err.response?.data?.message ||
            err.message ||
            "Failed to load users."
        );
      } finally {
        setLoading(false);
      }
    };

    loadUsers();
  }, []);

  const filteredUsers = useMemo(() => {
    return users.filter((user) => {
      const name = user.fullName || "";
      const email = user.email || "";
      const role = String(user.role || "").replace(/^ROLE_/, "");
      const status = user.enabled ? "Active" : "Inactive";

      const query = searchTerm.trim().toLowerCase();

      const matchesSearch =
        name.toLowerCase().includes(query) ||
        email.toLowerCase().includes(query);

      const matchesRole =
        roleFilter === "All" || role === roleFilter;

      const matchesStatus =
        statusFilter === "All" || status === statusFilter;

      return matchesSearch && matchesRole && matchesStatus;
    });
  }, [users, searchTerm, roleFilter, statusFilter]);

  const handleViewUser = async (userId) => {
  try {
    setViewLoading(true);
    setViewError("");
    setSelectedUser(null);

    const userData = await getUserById(userId);
    setSelectedUser(userData);
  } catch (err) {
    console.error("Failed to fetch user details:", err);
    setViewError(
      err.response?.data?.message ||
        err.message ||
        "Failed to load user details."
    );
  } finally {
    setViewLoading(false);
  }
};

const handleEditUser = (user) => {
  setEditingUser(user);
  setEditForm({
    fullName: user.fullName || "",
    email: user.email || "",
    role: String(user.role || "USER").replace(/^ROLE_/, ""),
  });
  setEditError("");
  
};

const handleEditFormChange = (event) => {
  const { name, value } = event.target;

  setEditForm((current) => ({
    ...current,
    [name]: value,
  }));
};

const handleSaveUser = async (event) => {
  event.preventDefault();

  if (!editingUser) return;

  try {
    setEditLoading(true);
    setEditError("");
    

    const updatedUser = await updateAdminUser(
      editingUser.id,
      {
        fullName: editForm.fullName.trim(),
        email: editForm.email.trim(),
        role: editForm.role,
      }
    );

   setUsers((currentUsers) =>
  currentUsers.map((user) =>
    user.id === updatedUser.id ? updatedUser : user
  )
);

setSelectedUser((currentUser) =>
  currentUser?.id === updatedUser.id
    ? updatedUser
    : currentUser
);

setEditingUser(null);
  } catch (err) {
    console.error("User update error:", err);

    setEditError(
      err.response?.data?.message ||
        err.message ||
        "Failed to update user."
    );
  } finally {
    setEditLoading(false);
  }
};

const handleAddFormChange = (event) => {
  const { name, value } = event.target;

  setAddForm((current) => ({
    ...current,
    [name]: value,
  }));
};

const handleCreateUser = async (event) => {
  event.preventDefault();

  try {
    setAddLoading(true);
    setAddError("");

    const newUser = await createAdminUser({
      fullName: addForm.fullName.trim(),
      email: addForm.email.trim(),
      password: addForm.password,
      role: addForm.role,
    });

    setUsers((currentUsers) => [...currentUsers, newUser]);

    setShowAddUser(false);
    setAddForm({
      fullName: "",
      email: "",
      password: "",
      role: "USER",
    });
  } catch (err) {
    console.error("Create user error:", err);

    setAddError(
      err.response?.data?.message ||
        err.message ||
        "Failed to create user."
    );
  } finally {
    setAddLoading(false);
  }
};

const handleToggleUserStatus = async (user) => {
  const newEnabledStatus = !user.enabled;

  const confirmed = window.confirm(
    `Are you sure you want to ${
      newEnabledStatus ? "enable" : "disable"
    } ${user.fullName || user.email}?`
  );

  if (!confirmed) return;

  try {
    setError("");

    await updateAdminUserStatus(user.id, newEnabledStatus);

    setUsers((currentUsers) =>
      currentUsers.map((currentUser) =>
        currentUser.id === user.id
          ? { ...currentUser, enabled: newEnabledStatus }
          : currentUser
      )
    );
  } catch (err) {
    console.error("User status update error:", err);

    setError(
      err.response?.data?.message ||
        err.message ||
        "Failed to update user status."
    );
  }
};


const handleDeleteUser = async (user) => {
  const confirmed = window.confirm(
    `Are you sure you want to permanently delete ${
      user.fullName || user.email
    }?`
  );

  if (!confirmed) return;

  try {
    setError("");

    await deleteAdminUser(user.id);

    setUsers((currentUsers) =>
      currentUsers.filter(
        (currentUser) => currentUser.id !== user.id
      )
    );

    if (selectedUser?.id === user.id) {
      setSelectedUser(null);
    }
  } catch (err) {
    console.error("User deletion error:", err);

    setError(
      err.response?.data?.message ||
        err.message ||
        "Failed to delete user."
    );
  }
};




  return (
    <div className="admin-users-page">

      {/* ================= HEADER ================= */}

      <div className="admin-users-header">

        <div>
          <p className="admin-users-eyebrow">
            USER MANAGEMENT
          </p>

          <h1>
            Users
          </h1>

          <p>
            Manage registered users and account access.
          </p>
        </div>

        <button
              type="button"
                className="admin-add-user-button"
               onClick={() => {
                  setAddError("");
                  setShowAddUser(true);
                  }}
                   >
                   <UserPlus size={16} />
               <span>Add User</span>
               </button>

      </div>


      {/* ================= SUMMARY ================= */}

      <div className="admin-users-summary">

        <div className="admin-users-summary-icon">
          <UsersIcon size={18} />
        </div>

        <div>
          <span>
            Total Registered Users
          </span>

          <strong>
            {users.length}
          </strong>
        </div>

      </div>


      {/* ================= USERS PANEL ================= */}

      <section className="admin-users-panel">

        {/* ================= TOOLBAR ================= */}

        <div className="admin-users-toolbar">

          {/* Search */}

          <div className="admin-users-search">

            <Search size={16} />

            <input
              type="text"
              placeholder="Search by name or email..."
              value={searchTerm}
              onChange={(event) =>
                setSearchTerm(event.target.value)
              }
            />

          </div>


          {/* Role Filter */}

          <select
            value={roleFilter}
            onChange={(event) =>
              setRoleFilter(event.target.value)
            }
            className="admin-users-filter"
          >
            <option value="All">
              All Roles
            </option>

            <option value="USER">
              User
            </option>

            <option value="ADMIN">
              Admin
            </option>
          </select>


          {/* Status Filter */}

          <select
            value={statusFilter}
            onChange={(event) =>
              setStatusFilter(event.target.value)
            }
            className="admin-users-filter"
          >
            <option value="All">
              All Status
            </option>

            <option value="Active">
              Active
            </option>

            <option value="Inactive">
              Inactive
            </option>
          </select>

        </div>


        {/* ================= TABLE ================= */}

        <div className="admin-users-table-wrapper">

          <table className="admin-users-table">

            <thead>
              <tr>
                <th>User</th>
                <th>Email</th>
                <th>Role</th>
                <th>Status</th>
                <th>Action</th>
              </tr>
            </thead>

            <tbody>

              

                {loading ? (
  <tr>
    <td colSpan="5" className="admin-users-empty">
      Loading users...
    </td>
  </tr>
) : error ? (
  <tr>
    <td colSpan="5" className="admin-users-empty">
      {error}
    </td>
  </tr>
) : filteredUsers.length > 0 ? (

                filteredUsers.map((user) => (

                  <tr key={user.id}>

                    {/* User */}

                    <td>

                      <div className="admin-users-user">

                        <div className="admin-users-avatar">
                          {(user.fullName || user.email || "U")
                            .charAt(0)
                            .toUpperCase()}
                        </div>

                        <div>

                          <strong>
                            {user.fullName || "Unnamed User"}
                          </strong>

                          <span>
                            User ID #{user.id}
                          </span>

                        </div>

                      </div>

                    </td>


                    {/* Email */}

                    <td>

                      <span className="admin-users-email">
                        {user.email}
                      </span>

                    </td>


                    {/* Role */}

                    <td>

                      <span className="admin-users-role">
                        {String(user.role || "USER").replace(/^ROLE_/, "")}
                      </span>

                    </td>


                    {/* Status */}

                    <td>

                      <span
                       className={`admin-users-status ${
                       user.enabled ? "active" : "inactive"
                       }`}
                       >
                      <span />
                        {user.enabled ? "Active" : "Inactive"}
                     </span>

                    </td>


                    {/* Actions */}

                    <td>

                      <div className="admin-users-actions">

                        <button
                         type="button"
                         title="View User"
                          onClick={() => handleViewUser(user.id)}
                             >
                          <Eye size={15} />
                        </button>

                        <button
                            type="button"
                            title="Edit User"
                            onClick={() => handleEditUser(user)}
                            >
                           <Pencil size={15} />
                        </button>

                        <button
                            type="button"
                             title={user.enabled ? "Disable User" : "Enable User"}
                             onClick={() => handleToggleUserStatus(user)}
                               >
                             <UserX size={15} />
                        </button>

                       
                         <button
                              type="button"
                              title="Delete User"
                              onClick={() => handleDeleteUser(user)}
                              className="admin-user-delete-button"
                              >
                             <Trash2 size={15} />
                          </button>




                       
                      </div>

                    </td>

                  </tr>

                ))

              ) : (

                <tr>

                  <td
                    colSpan="5"
                    className="admin-users-empty"
                  >
                    No users found.
                  </td>

                </tr>

              )}

            </tbody>

          </table>

        </div>


        {/* ================= FOOTER ================= */}

        <div className="admin-users-footer">

          <span>
            Showing {filteredUsers.length} of{" "}
            {users.length} users
          </span>

          <div className="admin-users-pagination">

            <button type="button">
              1
            </button>

            <button type="button">
              2
            </button>

            <button type="button">
              3
            </button>

            <button type="button">
              →
            </button>

          </div>

        </div>

      </section>

      {(selectedUser || viewLoading || viewError) && (
  <div
    className="admin-user-modal-overlay"
    onClick={() => {
      setSelectedUser(null);
      setViewError("");
    }}
  >
    <div
      className="admin-user-modal"
      onClick={(event) => event.stopPropagation()}
    >
      <div className="admin-user-modal-header">
        <h2>User Details</h2>

        <button
          type="button"
          onClick={() => {
            setSelectedUser(null);
            setViewError("");
          }}
          aria-label="Close modal"
        >
          ×
        </button>
      </div>

      {viewLoading ? (
        <p>Loading user details...</p>
      ) : viewError ? (
        <p>{viewError}</p>
      ) : selectedUser ? (
        <div className="admin-user-modal-details">
          <div>
            <span>Full Name</span>
            <strong>{selectedUser.fullName || "N/A"}</strong>
          </div>

          <div>
            <span>User ID</span>
            <strong>#{selectedUser.id}</strong>
          </div>

          <div>
            <span>Email</span>
            <strong>{selectedUser.email || "N/A"}</strong>
          </div>

          <div>
            <span>Role</span>
            <strong>
              {String(selectedUser.role || "USER").replace(
                /^ROLE_/,
                ""
              )}
            </strong>
          </div>

          <div>
            <span>Account Status</span>
            <strong>
              {selectedUser.enabled ? "Active" : "Inactive"}
            </strong>
          </div>

          <div>
            <span>Registration Date</span>
            <strong>
              {selectedUser.createdAt
                ? new Date(selectedUser.createdAt).toLocaleString()
                : "N/A"}
            </strong>
          </div>
        </div>
      ) : null}
    </div>
  </div>
)}

   
{editingUser && (
  <div
    className="admin-user-modal-overlay"
    onClick={() => {
      if (!editLoading) setEditingUser(null);
    }}
  >
    <div
      className="admin-user-modal"
      onClick={(event) => event.stopPropagation()}
    >
      <div className="admin-user-modal-header">
        <h2>Edit User</h2>

        <button
          type="button"
          disabled={editLoading}
          onClick={() => setEditingUser(null)}
          aria-label="Close edit modal"
        >
          ×
        </button>
      </div>
      

      <form onSubmit={handleSaveUser} className="admin-user-edit-form">
        <label htmlFor="edit-fullName">Full Name</label>
        <input
          id="edit-fullName"
          name="fullName"
          value={editForm.fullName}
          onChange={handleEditFormChange}
          maxLength={100}
          required
        />

        <label htmlFor="edit-email">Email</label>
        <input
          id="edit-email"
          name="email"
          type="email"
          value={editForm.email}
          onChange={handleEditFormChange}
          maxLength={100}
          required
        />

        <label htmlFor="edit-role">Role</label>
        <select
          id="edit-role"
          name="role"
          value={editForm.role}
          onChange={handleEditFormChange}
          required
        >
          <option value="USER">User</option>
          <option value="ADMIN">Admin</option>
        </select>

        {editError && (
          <p className="admin-user-edit-error">{editError}</p>
        )}

        <div className="admin-user-edit-actions">
          <button
            type="button"
            className="admin-user-edit-cancel"
            disabled={editLoading}
            onClick={() => setEditingUser(null)}
          >
            Cancel
          </button>

          <button
            type="submit"
            className="admin-user-edit-save"
            disabled={editLoading}
          >
            {editLoading ? "Saving..." : "Save Changes"}
          </button>
        </div>
      </form>
    </div>
  </div>
)}

  
{showAddUser && (
  <div
    className="admin-user-modal-overlay"
    onClick={() => {
      if (!addLoading) setShowAddUser(false);
    }}
  >
    <div
      className="admin-user-modal"
      onClick={(event) => event.stopPropagation()}
    >
      <div className="admin-user-modal-header">
        <h2>Add User</h2>

        <button
          type="button"
          disabled={addLoading}
          onClick={() => setShowAddUser(false)}
          aria-label="Close add user modal"
        >
          ×
        </button>
      </div>

      <form
        onSubmit={handleCreateUser}
        className="admin-user-edit-form"
      >
        <label htmlFor="add-fullName">Full Name</label>
        <input
          id="add-fullName"
          name="fullName"
          value={addForm.fullName}
          onChange={handleAddFormChange}
          maxLength={100}
          required
        />

        <label htmlFor="add-email">Email</label>
        <input
          id="add-email"
          name="email"
          type="email"
          value={addForm.email}
          onChange={handleAddFormChange}
          maxLength={100}
          required
        />

        <label htmlFor="add-password">Password</label>
        <input
          id="add-password"
          name="password"
          type="password"
          value={addForm.password}
          onChange={handleAddFormChange}
          minLength={8}
          maxLength={72}
          autoComplete="new-password"
          required
        />

        <label htmlFor="add-role">Role</label>
        <select
          id="add-role"
          name="role"
          value={addForm.role}
          onChange={handleAddFormChange}
          required
        >
          <option value="USER">User</option>
          <option value="ADMIN">Admin</option>
        </select>

        {addError && (
          <p className="admin-user-edit-error">
            {addError}
          </p>
        )}

        <div className="admin-user-edit-actions">
          <button
            type="button"
            className="admin-user-edit-cancel"
            disabled={addLoading}
            onClick={() => setShowAddUser(false)}
          >
            Cancel
          </button>

          <button
            type="submit"
            className="admin-user-edit-save"
            disabled={addLoading}
          >
            {addLoading ? "Creating..." : "Create User"}
          </button>
        </div>
      </form>
    </div>
  </div>
)}
  
    </div>
    
  );
};

export default AdminUsers;