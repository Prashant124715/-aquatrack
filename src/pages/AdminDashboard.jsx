import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { getAllReports, updateReportStatus, deleteReport } from "../firebase/db";
import { useAuth } from "../hooks/useAuth";

export default function AdminDashboard() {
  const [reports, setReports] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState("All");
  const [deletingId, setDeletingId] = useState(null); // tracks which report is being deleted
  const { user } = useAuth();
  const navigate = useNavigate();

  useEffect(() => { if (!user) navigate("/login"); }, [user, navigate]);

  useEffect(() => {
    async function fetchReports() {
      const data = await getAllReports();
      setReports(data);
      setLoading(false);
    }
    fetchReports();
  }, []);

  async function handleStatusChange(reportId, newStatus) {
    await updateReportStatus(reportId, newStatus);
    setReports((prev) => prev.map((r) => r.id === reportId ? { ...r, status: newStatus } : r));
  }

  // ── Delete report with confirmation ──────────────────────
  async function handleDelete(reportId) {
    const confirmed = window.confirm("Are you sure you want to delete this report? This cannot be undone.");
    if (!confirmed) return;
    setDeletingId(reportId);
    try {
      await deleteReport(reportId);
      // Remove from local state so UI updates instantly
      setReports((prev) => prev.filter((r) => r.id !== reportId));
    } catch {
      alert("Failed to delete report. Please try again.");
    }
    setDeletingId(null);
  }

  const filtered = filter === "All" ? reports : reports.filter((r) => r.status === filter);
  const counts = {
    total: reports.length,
    pending: reports.filter((r) => r.status === "Pending").length,
    investigating: reports.filter((r) => r.status === "Investigating").length,
    resolved: reports.filter((r) => r.status === "Resolved").length,
  };

  return (
    <div className="page">

      {/* Header */}
      <div className="fade-up" style={{ marginBottom: 28 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 8 }}>
          <div style={{ width: 4, height: 28, background: "linear-gradient(180deg,#1a6fc4,#06b6d4)", borderRadius: 99 }} />
          <h1 className="page-title" style={{ marginBottom: 0 }}>Admin Dashboard</h1>
        </div>
        <p className="page-subtitle" style={{ paddingLeft: 16 }}>
          Manage and update water quality reports from the community.
        </p>
      </div>

      {/* Stat Cards */}
      <div className="stats-row fade-up-1">
        {[
          { label: "Total Reports", value: counts.total, color: "#1a6fc4", icon: "📊", bg: "#eff6ff" },
          { label: "Pending", value: counts.pending, color: "#d97706", icon: "⏳", bg: "#fffbeb" },
          { label: "Investigating", value: counts.investigating, color: "#2563eb", icon: "🔍", bg: "#eff6ff" },
          { label: "Resolved", value: counts.resolved, color: "#059669", icon: "✅", bg: "#f0fdf4" },
        ].map((s, i) => (
          <div key={i} className="stat-card" style={{ background: s.bg }}>
            <div style={{ fontSize: 24, marginBottom: 8 }}>{s.icon}</div>
            <div className="stat-label">{s.label}</div>
            <div className="stat-value" style={{ color: s.color }}>{s.value}</div>
          </div>
        ))}
      </div>

      {/* Filter Tabs */}
      <div className="fade-up-2" style={{ display: "flex", gap: 8, marginBottom: 20, flexWrap: "wrap" }}>
        {["All", "Pending", "Investigating", "Resolved"].map((status) => (
          <button key={status} onClick={() => setFilter(status)} className="btn"
            style={{
              padding: "8px 18px", fontSize: 13,
              background: filter === status ? "linear-gradient(135deg,#1a6fc4,#06b6d4)" : "var(--white)",
              color: filter === status ? "white" : "var(--gray-600)",
              border: filter === status ? "none" : "1.5px solid var(--gray-200)",
              boxShadow: filter === status ? "var(--shadow-blue)" : "var(--shadow-xs)",
              fontFamily: "'Syne',sans-serif",
            }}>
            {status}
          </button>
        ))}
      </div>

      {/* Table */}
      <div className="card fade-up-3" style={{ overflow: "hidden" }}>
        <div style={{
          padding: "16px 20px", borderBottom: "1px solid var(--gray-100)",
          background: "linear-gradient(135deg,#f8fafc,#fff)",
          display: "flex", alignItems: "center", justifyContent: "space-between"
        }}>
          <span style={{ fontFamily: "'Syne',sans-serif", fontWeight: 700, fontSize: 14, color: "var(--gray-800)" }}>
            Reports — {filtered.length} shown
          </span>
        </div>

        <div className="table-wrapper">
          {loading ? (
            <div style={{ padding: "40px", textAlign: "center", color: "var(--gray-400)", fontSize: 14 }}>
              ⏳ Loading reports...
            </div>
          ) : filtered.length === 0 ? (
            <div style={{ padding: "48px", textAlign: "center" }}>
              <div style={{ fontSize: 40, marginBottom: 12 }}>📭</div>
              <div style={{ fontFamily: "'Syne',sans-serif", fontWeight: 700, fontSize: 16, color: "var(--gray-600)" }}>No reports found</div>
              <div style={{ fontSize: 13, color: "var(--gray-400)", marginTop: 4 }}>Try a different filter</div>
            </div>
          ) : (
            <table>
              <thead>
                <tr>
                  <th>Photo</th>
                  <th>Location</th>
                  <th>Description</th>
                  <th>Date</th>
                  <th>Status</th>
                  <th>Action</th>
                </tr>
              </thead>
              <tbody>
                {filtered.map((report) => (
                  <tr key={report.id}>

                    {/* Photo */}
                    <td>
                      {report.photoURL ? (
                        <img src={report.photoURL} alt="Water"
                          style={{ width: 56, height: 56, objectFit: "cover", borderRadius: 10, boxShadow: "var(--shadow-sm)" }} />
                      ) : (
                        <div style={{ width: 56, height: 56, borderRadius: 10, background: "var(--gray-100)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 20 }}>💧</div>
                      )}
                    </td>

                    {/* Location */}
                    <td style={{ maxWidth: 180 }}>
                      <div style={{ fontSize: 13, fontWeight: 600, color: "var(--gray-800)" }}>
                        {report.address?.slice(0, 50) || "Unknown"}
                      </div>
                      <div style={{ fontSize: 11, color: "var(--gray-400)", marginTop: 2 }}>
                        {report.lat?.toFixed(4)}, {report.lng?.toFixed(4)}
                      </div>
                    </td>

                    {/* Description */}
                    <td style={{ maxWidth: 220 }}>
                      <div style={{ fontSize: 13, color: "var(--gray-600)", lineHeight: 1.5 }}>
                        {report.description?.slice(0, 80)}{report.description?.length > 80 ? "..." : ""}
                      </div>
                    </td>

                    {/* Date */}
                    <td style={{ fontSize: 12, color: "var(--gray-400)", whiteSpace: "nowrap" }}>
                      {report.createdAt?.toDate ? report.createdAt.toDate().toLocaleDateString() : "N/A"}
                    </td>

                    {/* Status dropdown */}
                    <td>
                      <select className="status-select" value={report.status}
                        onChange={(e) => handleStatusChange(report.id, e.target.value)}
                        style={{
                          color: report.status === "Pending" ? "#92400e" : report.status === "Investigating" ? "#1e40af" : "#065f46",
                          background: report.status === "Pending" ? "#fef3c7" : report.status === "Investigating" ? "#dbeafe" : "#d1fae5",
                        }}>
                        <option value="Pending">⏳ Pending</option>
                        <option value="Investigating">🔍 Investigating</option>
                        <option value="Resolved">✅ Resolved</option>
                      </select>
                    </td>

                    {/* Delete button */}
                    <td>
                      <button
                        onClick={() => handleDelete(report.id)}
                        disabled={deletingId === report.id}
                        style={{
                          background: deletingId === report.id ? "#f1f5f9" : "#fee2e2",
                          color: deletingId === report.id ? "#94a3b8" : "#991b1b",
                          border: "none",
                          borderRadius: 8,
                          padding: "7px 12px",
                          fontSize: 13,
                          fontWeight: 600,
                          cursor: deletingId === report.id ? "not-allowed" : "pointer",
                          transition: "all 0.15s",
                          fontFamily: "'Syne',sans-serif",
                        }}
                        onMouseOver={(e) => { if (deletingId !== report.id) e.target.style.background = "#fecaca"; }}
                        onMouseOut={(e) => { if (deletingId !== report.id) e.target.style.background = "#fee2e2"; }}
                      >
                        {deletingId === report.id ? "Deleting..." : "🗑️ Delete"}
                      </button>
                    </td>

                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>
      </div>
    </div>
  );
}