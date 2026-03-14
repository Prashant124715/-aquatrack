import { useState } from "react";
import { uploadPhoto, submitReport } from "../firebase/db";

export default function ReportPage() {
  const [photo, setPhoto] = useState(null);
  const [photoPreview, setPhotoPreview] = useState(null);
  const [location, setLocation] = useState(null);
  const [address, setAddress] = useState("");
  const [description, setDescription] = useState("");
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState(null);

  function handlePhotoChange(e) {
    const file = e.target.files[0];
    if (!file) return;
    setPhoto(file);
    setPhotoPreview(URL.createObjectURL(file));
  }

  function getLocation() {
    if (!navigator.geolocation) { alert("Geolocation not supported."); return; }
    setAddress("Detecting your location...");
    navigator.geolocation.getCurrentPosition(
      async (pos) => {
        const { latitude, longitude } = pos.coords;
        setLocation({ lat: latitude, lng: longitude });
        try {
          const resp = await fetch(`https://nominatim.openstreetmap.org/reverse?lat=${latitude}&lon=${longitude}&format=json`);
          const data = await resp.json();
          setAddress(data.display_name || `${latitude.toFixed(5)}, ${longitude.toFixed(5)}`);
        } catch {
          setAddress(`${latitude.toFixed(5)}, ${longitude.toFixed(5)}`);
        }
      },
      () => setAddress("Location access denied.")
    );
  }

  async function handleSubmit(e) {
    e.preventDefault();
    if (!photo) return setMessage({ type: "error", text: "Please add a photo." });
    if (!location) return setMessage({ type: "error", text: "Please detect your location." });
    if (!description) return setMessage({ type: "error", text: "Please describe the issue." });
    setLoading(true);
    setMessage(null);
    try {
      const photoURL = await uploadPhoto(photo);
      await submitReport({ photoURL, lat: location.lat, lng: location.lng, address, description, reportedBy: "Anonymous" });
      setMessage({ type: "success", text: "✅ Report submitted! Thank you for helping your community." });
      setPhoto(null); setPhotoPreview(null); setLocation(null); setAddress(""); setDescription("");
    } catch {
      setMessage({ type: "error", text: "❌ Failed to submit. Please try again." });
    }
    setLoading(false);
  }

  return (
    <div className="page" style={{ maxWidth: 640 }}>
      <div className="fade-up" style={{ marginBottom: 28 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 8 }}>
          <div style={{ width: 4, height: 28, background: "linear-gradient(180deg,#1a6fc4,#06b6d4)", borderRadius: 99 }} />
          <h1 className="page-title" style={{ marginBottom: 0 }}>Report Unsafe Water</h1>
        </div>
        <p className="page-subtitle" style={{ paddingLeft: 16 }}>
          Help your community by reporting contaminated water sources. Takes less than 2 minutes.
        </p>
      </div>

      <div className="card fade-up-1" style={{ padding: "32px 36px", boxShadow: "var(--shadow-3d)", overflow: "visible" }}>
        {message && <div className={`alert alert-${message.type}`}>{message.text}</div>}

        <form onSubmit={handleSubmit}>

          {/* Step 1 */}
          <div className="form-group">
            <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 10 }}>
              <div style={{ width: 32, height: 32, borderRadius: 10, background: "linear-gradient(135deg,#1a6fc4,#06b6d4)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 16, flexShrink: 0 }}>📸</div>
              <label className="form-label" style={{ marginBottom: 0 }}>Add a Photo</label>
            </div>
            <label className="photo-upload-box" style={{
              display: "block", width: "100%",
              border: "2px dashed #cbd5e1",
              borderRadius: 16, padding: "32px 20px",
              textAlign: "center", cursor: "pointer",
              background: "linear-gradient(135deg,#f8fafc,#ffffff)",
            }}>
              <input type="file" accept="image/*" onChange={handlePhotoChange} />
              {photoPreview ? (
                <img src={photoPreview} alt="Preview" className="photo-preview" />
              ) : (
                <>
                  <div className="upload-icon">📷</div>
                  <div style={{ fontFamily: "'Syne',sans-serif", fontWeight: 600, fontSize: 14, marginBottom: 6, color: "var(--gray-700)" }}>
                    Tap to upload a photo
                  </div>
                  <p style={{ fontSize: 12, color: "var(--gray-400)" }}>JPG, PNG up to 5MB</p>
                </>
              )}
            </label>
            {photo && (
              <button type="button" onClick={() => { setPhoto(null); setPhotoPreview(null); }}
                style={{ fontSize: 12, color: "var(--red)", marginTop: 8, border: "none", background: "none", cursor: "pointer", fontWeight: 600 }}>
                ✕ Remove photo
              </button>
            )}
          </div>

          {/* Step 2 */}
          <div className="form-group">
            <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 10 }}>
              <div style={{ width: 32, height: 32, borderRadius: 10, background: "linear-gradient(135deg,#059669,#10b981)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 16, flexShrink: 0 }}>📍</div>
              <label className="form-label" style={{ marginBottom: 0 }}>Capture Location</label>
            </div>
            <div className="location-box">
              <div className="loc-icon">📡</div>
              <div className="loc-text">{address || "Location not yet detected"}</div>
              {location && <span style={{ fontSize: 11, color: "#059669", fontWeight: 600 }}>✓ Detected</span>}
            </div>
            <button type="button" className="btn btn-outline" style={{ marginTop: 10, fontSize: 13 }} onClick={getLocation}>
              📡 Use My GPS Location
            </button>
          </div>

          {/* Step 3 */}
          <div className="form-group">
            <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 10 }}>
              <div style={{ width: 32, height: 32, borderRadius: 10, background: "linear-gradient(135deg,#d97706,#f59e0b)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 16, flexShrink: 0 }}>✍️</div>
              <label className="form-label" style={{ marginBottom: 0 }}>Describe the Issue</label>
            </div>
            <textarea
              className="form-textarea"
              placeholder="Describe the problem — color, smell, visible debris, nearby landmarks..."
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              maxLength={500}
            />
            <div style={{ fontSize: 12, color: "var(--gray-400)", textAlign: "right", marginTop: 4 }}>
              {description.length}/500
            </div>
          </div>

          {/* Submit */}
          <button type="submit" className="btn btn-primary"
            style={{ width: "100%", padding: "15px", fontSize: 16 }} disabled={loading}>
            {loading ? "Submitting..." : "🚨 Submit Report"}
          </button>

          <p style={{ textAlign: "center", fontSize: 12, color: "var(--gray-400)", marginTop: 14, lineHeight: 1.6 }}>
            🔒 Your report is anonymous and helps ensure safe water for everyone.
          </p>
        </form>
      </div>
    </div>
  );
}