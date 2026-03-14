import { useEffect, useState } from "react";
import { MapContainer, TileLayer, Marker, Popup } from "react-leaflet";
import L from "leaflet";
import "leaflet/dist/leaflet.css";
import { getAllReports } from "../firebase/db";

delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon-2x.png",
  iconUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png",
  shadowUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png",
});

const redMarker = new L.Icon({
  iconUrl: "https://raw.githubusercontent.com/pointhi/leaflet-color-markers/master/img/marker-icon-red.png",
  shadowUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png",
  iconSize: [25, 41],
  iconAnchor: [12, 41],
  popupAnchor: [1, -34],
  shadowSize: [41, 41],
});

const DEFAULT_CENTER = [20.5937, 78.9629];
const DEFAULT_ZOOM = 5;

export default function MapPage() {
  const [reports, setReports] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchReports() {
      const data = await getAllReports();
      setReports(data);
      setLoading(false);
    }
    fetchReports();
  }, []);

  return (
    <div className="page">
      <h1 className="page-title">Water Quality Map</h1>
      <p className="page-subtitle">
        {reports.length} contaminated water source{reports.length !== 1 ? "s" : ""} reported.
        Click a marker to see details.
      </p>

      <div style={{ display: "flex", gap: 20, marginBottom: 16, fontSize: 13, color: "var(--gray-600)" }}>
        <span>🔴 Contaminated site</span>
        <span style={{ color: "var(--gray-400)" }}>Click marker → view report</span>
      </div>

      {loading && <div className="alert alert-info">Loading map...</div>}

      <MapContainer
        center={DEFAULT_CENTER}
        zoom={DEFAULT_ZOOM}
        style={{ width: "100%", height: "520px", borderRadius: "12px", zIndex: 1 }}
      >
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />
        {reports.map((report) => (
          <Marker
            key={report.id}
            position={[report.lat, report.lng]}
            icon={redMarker}
          >
            <Popup>
              <div style={{ maxWidth: 200 }}>
                {report.photoURL && (
                  <img src={report.photoURL} alt="Water source"
                    style={{ width: "100%", height: 120, objectFit: "cover", borderRadius: 6, marginBottom: 8 }}
                  />
                )}
                <p style={{ fontWeight: 600, fontSize: 13, marginBottom: 4 }}>
                  📍 {report.address?.slice(0, 60) || "Unknown location"}
                </p>
                <p style={{ fontSize: 12, color: "#475569", marginBottom: 8 }}>
                  {report.description}
                </p>
                <span style={{
                  padding: "3px 10px", borderRadius: 99, fontSize: 12, fontWeight: 600,
                  background: report.status === "Resolved" ? "#dcfce7" : report.status === "Investigating" ? "#dbeafe" : "#fef3c7",
                  color: report.status === "Resolved" ? "#166534" : report.status === "Investigating" ? "#1e40af" : "#92400e",
                }}>
                  {report.status}
                </span>
              </div>
            </Popup>
          </Marker>
        ))}
      </MapContainer>

      {reports.length > 0 && (
        <div style={{ marginTop: 28 }}>
          <h2 style={{ fontSize: 16, fontWeight: 700, marginBottom: 14 }}>Recent Reports</h2>
          <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
            {reports.slice(0, 5).map((r) => (
              <div key={r.id} className="card"
                style={{ padding: "14px 16px", display: "flex", gap: 12, alignItems: "center" }}>
                {r.photoURL && (
                  <img src={r.photoURL} alt="" style={{ width: 52, height: 52, borderRadius: 8, objectFit: "cover", flexShrink: 0 }} />
                )}
                <div style={{ flex: 1 }}>
                  <div style={{ fontWeight: 600, fontSize: 13, marginBottom: 2 }}>
                    {r.address?.slice(0, 60) || "Unknown"}
                  </div>
                  <div style={{ fontSize: 12, color: "var(--gray-600)" }}>
                    {r.description?.slice(0, 80)}...
                  </div>
                </div>
                <span style={{
                  padding: "3px 10px", borderRadius: 99, fontSize: 12, fontWeight: 600,
                  background: r.status === "Resolved" ? "#dcfce7" : r.status === "Investigating" ? "#dbeafe" : "#fef3c7",
                  color: r.status === "Resolved" ? "#166534" : r.status === "Investigating" ? "#1e40af" : "#92400e",
                }}>
                  {r.status}
                </span>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

