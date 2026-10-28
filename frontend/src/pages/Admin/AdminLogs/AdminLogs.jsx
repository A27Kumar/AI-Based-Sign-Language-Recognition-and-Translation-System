import {
  Search,
  Activity,
  CheckCircle2,
  XCircle,
  Clock3,
  ShieldCheck,
} from "lucide-react";

import { useEffect, useMemo, useState } from "react";

import { getAllLogs } from "../../../services/adminService";


import "./AdminLogs.css";

const AdminLogs = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");
  const [logs, setLogs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
  const loadLogs = async () => {
    try {
      setLoading(true);
      setError("");

      const data = await getAllLogs();
      setLogs(Array.isArray(data) ? data : []);
    } catch (err) {
      console.error("System logs loading error:", err);
      setError(
        err.response?.data?.message ||
          err.message ||
          "Failed to load system logs."
      );
    } finally {
      setLoading(false);
    }
  };

  loadLogs();
  }, []);

  const filteredLogs = useMemo(() => {
  const search = searchTerm.toLowerCase();

  return logs.filter((log) => {
    const matchesSearch =
      (log.user || "").toLowerCase().includes(search) ||
      (log.action || "").toLowerCase().includes(search) ||
      (log.module || "").toLowerCase().includes(search);

    const matchesStatus =
      statusFilter === "All" ||
      log.status === statusFilter;

    return matchesSearch && matchesStatus;
  });
}, [logs, searchTerm, statusFilter]);

const successfulLogs = logs.filter(
  (log) => log.status?.toLowerCase() === "success"
).length;

const failedLogs = logs.filter(
  (log) => log.status?.toLowerCase() === "failed"
).length;

  

  return (
    <div className="admin-logs-page">

      {/* HEADER */}

      <div className="admin-logs-header">
        <div>
          <p className="admin-logs-eyebrow">
            SYSTEM MONITORING
          </p>

          <h1>System Logs</h1>

          <p>
            Monitor system activity, authentication events and user actions.
          </p>
        </div>
      </div>


      {/* SUMMARY */}

      <div className="admin-logs-summary">

        <div className="admin-logs-summary-card">
          <div className="admin-logs-summary-icon">
            <Activity size={18} />
          </div>

          <div>
            <span>Total Logs</span>
            <strong>{logs.length}</strong>
          </div>
        </div>


        <div className="admin-logs-summary-card">
          <div className="admin-logs-summary-icon success">
            <CheckCircle2 size={18} />
          </div>

          <div>
            <span>Successful</span>
            <strong>{successfulLogs}</strong>
          </div>
        </div>


        <div className="admin-logs-summary-card">
          <div className="admin-logs-summary-icon error">
            <XCircle size={18} />
          </div>

          <div>
            <span>Failed</span>
            <strong>{failedLogs}</strong>
          </div>
        </div>


        <div className="admin-logs-summary-card">
          <div className="admin-logs-summary-icon security">
            <ShieldCheck size={18} />
          </div>

          <div>
            <span>System Status</span>
            <strong>Healthy</strong>
          </div>
        </div>

      </div>


      {/* LOG PANEL */}

      <section className="admin-logs-panel">

        {/* TOOLBAR */}

        <div className="admin-logs-toolbar">

          <div className="admin-logs-search">
            <Search size={16} />

            <input
              type="text"
              placeholder="Search user, action or module..."
              value={searchTerm}
              onChange={(event) =>
                setSearchTerm(event.target.value)
              }
            />
          </div>


          <select
            className="admin-logs-filter"
            value={statusFilter}
            onChange={(event) =>
              setStatusFilter(event.target.value)
            }
          >
            <option value="All">All Status</option>
            <option value="Success">Success</option>
            <option value="Failed">Failed</option>
          </select>

        </div>


        {/* TABLE */}

        <div className="admin-logs-table-wrapper">

          <table className="admin-logs-table">

            <thead>
              <tr>
                <th>User</th>
                <th>Action</th>
                <th>Module</th>
                <th>Status</th>
                <th>Date</th>
                <th>Time</th>
              </tr>
            </thead>


            
<tbody>
  {loading ? (
    <tr>
      <td colSpan="6" className="admin-logs-empty">
        Loading system logs...
      </td>
    </tr>
  ) : error ? (
    <tr>
      <td colSpan="6" className="admin-logs-empty">
        {error}
      </td>
    </tr>
  ) : filteredLogs.length > 0 ? (
    filteredLogs.map((log) => (
      <tr key={log.id}>
        <td>
          <div className="admin-logs-user">
            <div className="admin-logs-avatar">
              {(log.user || "S").charAt(0).toUpperCase()}
            </div>

            <div>
              <strong>{log.user || "System"}</strong>
              <span>
                {log.userId != null
                  ? `User ID #${log.userId}`
                  : "System"}
              </span>
            </div>
          </div>
        </td>

        <td>
          <span className="admin-logs-action">
            {log.action}
          </span>
        </td>

        <td>
          <span className="admin-logs-module">
            {log.module}
          </span>
        </td>

        <td>
          <span
            className={`admin-logs-status ${
              (log.status || "").toLowerCase()
            }`}
          >
            {log.status?.toLowerCase() === "success" ? (
              <CheckCircle2 size={13} />
            ) : (
              <XCircle size={13} />
            )}
            {log.status || "Unknown"}
          </span>
        </td>

        <td>
          <span className="admin-logs-date">
            {log.createdAt
              ? new Date(log.createdAt).toLocaleDateString()
              : "N/A"}
          </span>
        </td>

        <td>
          <div className="admin-logs-time">
            <Clock3 size={14} />
            {log.createdAt
              ? new Date(log.createdAt).toLocaleTimeString()
              : "N/A"}
          </div>
        </td>
      </tr>
    ))
  ) : (
    <tr>
      <td colSpan="6" className="admin-logs-empty">
        No system logs found.
      </td>
    </tr>
  )}
</tbody>


          </table>

        </div>


        {/* FOOTER */}

        <div className="admin-logs-footer">

          <span>
            Showing {filteredLogs.length} of {logs.length} logs
          </span>

        </div>

      </section>

    </div>
  );

  
};

export default AdminLogs;