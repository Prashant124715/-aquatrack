// src/firebase/db.js
// All functions to read/write data in Firestore

import {
  collection,
  addDoc,
  getDocs,
  updateDoc,
  deleteDoc,
  doc,
  serverTimestamp,
  orderBy,
  query,
} from "firebase/firestore";
import { db } from "./config"; // storage import removed — using Cloudinary instead

// ── Collection name ──────────────────────────────────────────────
const REPORTS_COLLECTION = "reports";

// ── Upload a photo to Cloudinary (FREE - no billing required) ───
// Returns the public download URL of the uploaded image
export async function uploadPhoto(file) {
  const cloudName = process.env.REACT_APP_CLOUDINARY_CLOUD_NAME;
  const uploadPreset = process.env.REACT_APP_CLOUDINARY_UPLOAD_PRESET;

  const formData = new FormData();
  formData.append("file", file);
  formData.append("upload_preset", uploadPreset);

  const response = await fetch(
    `https://api.cloudinary.com/v1_1/${cloudName}/image/upload`,
    { method: "POST", body: formData }
  );

  const data = await response.json();

  if (!data.secure_url) throw new Error("Cloudinary upload failed");

  return data.secure_url; // Public image URL
}

// ── Submit a new water report ────────────────────────────────────
// reportData: { photoURL, lat, lng, address, description, reportedBy }
export async function submitReport(reportData) {
  const docRef = await addDoc(collection(db, REPORTS_COLLECTION), {
    ...reportData,
    status: "Pending",           // Default status
    createdAt: serverTimestamp(), // Auto timestamp
  });
  return docRef.id;
}

// ── Get all reports (newest first) ──────────────────────────────
export async function getAllReports() {
  const q = query(
    collection(db, REPORTS_COLLECTION),
    orderBy("createdAt", "desc")
  );
  const snapshot = await getDocs(q);
  return snapshot.docs.map((doc) => ({ id: doc.id, ...doc.data() }));
}

// ── Update report status (admin only) ────────────────────────────
// status: "Pending" | "Investigating" | "Resolved"
export async function updateReportStatus(reportId, status) {
  const reportRef = doc(db, REPORTS_COLLECTION, reportId);
  await updateDoc(reportRef, { status });
}

// ── Delete a report (admin only) ─────────────────────────────────
export async function deleteReport(reportId) {
  const reportRef = doc(db, REPORTS_COLLECTION, reportId);
  await deleteDoc(reportRef);
}