import {
  Search,
  Users as UsersIcon,
  UserPlus,
  MoreHorizontal,
  Eye,
  Pencil,
  UserX,
} from "lucide-react";

import { useMemo, useState } from "react";

import { recentUsers } from "../../../data/adminDummyData";

import "./AdminUsers.css";

const AdminUsers = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const [roleFilter, setRoleFilter] = useState("All");
  const [statusFilter, setStatusFilter] = useState("All");

  const filteredUsers = useMemo(() => {
    return recentUsers.filter((user) => {
      const matchesSearch =
        user.name
          .toLowerCase()
          .includes(searchTerm.toLowerCase()) ||
        user.email
          .toLowerCase()
          .includes(searchTerm.toLowerCase());

      const matchesRole =
        roleFilter === "All" ||
        user.role === roleFilter;

      const matchesStatus =
        statusFilter === "All" ||
        user.status === statusFilter;

      return (
        matchesSearch &&
        matchesRole &&
        matchesStatus
      );
    });
  }, [searchTerm, roleFilter, statusFilter]);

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
            {recentUsers.length}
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

              {filteredUsers.length > 0 ? (

                filteredUsers.map((user) => (

                  <tr key={user.id}>

                    {/* User */}

                    <td>

                      <div className="admin-users-user">

                        <div className="admin-users-avatar">
                          {user.name.charAt(0)}
                        </div>

                        <div>

                          <strong>
                            {user.name}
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
                        {user.role}
                      </span>

                    </td>


                    {/* Status */}

                    <td>

                      <span
                        className={`admin-users-status ${
                          user.status.toLowerCase()
                        }`}
                      >
                        <span />
                        {user.status}
                      </span>

                    </td>


                    {/* Actions */}

                    <td>

                      <div className="admin-users-actions">

                        <button
                          type="button"
                          title="View User"
                        >
                          <Eye size={15} />
                        </button>

                        <button
                          type="button"
                          title="Edit User"
                        >
                          <Pencil size={15} />
                        </button>

                        <button
                          type="button"
                          title="Disable User"
                        >
                          <UserX size={15} />
                        </button>

                        <button
                          type="button"
                          title="More"
                        >
                          <MoreHorizontal size={15} />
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
            {recentUsers.length} users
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

    </div>
  );
};

export default AdminUsers;